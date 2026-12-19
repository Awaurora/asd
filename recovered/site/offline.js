// The same URL serves the dedicated worker and the page adapter so existing
// local launchers can run the updated version without a new file route.
if (typeof document === 'undefined') {
  // The browser build of Emscripten uses window.indexedDB for IDBFS.
  self.window = self;
  importScripts('/world/world.js');
  runSimulation();
} else {
  const lanMode = getLanMode();
  if (lanMode) document.documentElement.dataset.lan = lanMode;
  const profiles = openProfiles();
  window.offlineClientKey = key => lanMode === 'join' ? 'lan.client.' + key : profiles.current.id === 'default'
    ? key : 'offline.client.' + profiles.current.id + '.' + key;
  window.offlineClientRead = key => {
    if (key === 'florrio_tutorial') return 'complete';
    return localStorage[window.offlineClientKey(key)] || null;
  };
  connectClient(profiles, lanMode);
  selectGuest();
  if (lanMode !== 'join') installShopDropSetting();
}

function readDropRate(value) {
  const rate = Number(value);
  return Number.isFinite(rate) && rate >= 1 && rate <= 100 ? Math.round(rate * 10) / 10 : 1;
}

function expandDropRolls(drops, multiplier) {
  const rolls = [];
  for (const drop of drops) {
    const chance = Math.round(drop.baseChance * multiplier * 1e12) / 1e12;
    const guaranteed = Math.floor(chance);
    for (let copy = 0; copy < guaranteed; copy++) {
      rolls.push({...drop, baseChance:1});
    }
    if (chance > guaranteed) {
      rolls.push({...drop, baseChance:chance - guaranteed});
    }
  }
  return rolls;
}

function favorAntWorkers(list) {
  const weights = new Map(list.split(';').filter(Boolean)
    .map(entry => { const [id, weight] = entry.split(':'); return [id, Number(weight)]; }));
  let changed = false;
  for (const species of ['ant', 'fire_ant']) {
    const worker = species + '_worker';
    const soldier = species + '_soldier';
    const current = weights.get(worker) || 0;
    const total = current + (weights.get(soldier) || 0);
    const target = Math.round(total * 0.85 * 1000) / 1000;
    if (target <= current) continue;
    weights.set(worker, target);
    weights.set(soldier, Math.round((total - target) * 1000) / 1000);
    changed = true;
  }
  if (!changed) return list;
  return [...weights].map(([id, weight]) => id + ':' + weight + ';').join('');
}

function favorCrabKingdomBubbles(area) {
  // These three contiguous pools run down the eastern edge of Crab Kingdom.
  if (!['ocean/5/263', 'ocean/5/262', 'ocean/5/281'].includes(area.id)) return area.mobs;
  const entries = area.mobs.trim().split(/\s*;\s*/).filter(Boolean)
    .map(entry => { const [id, weight] = entry.split(':'); return [id, Number(weight)]; });
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  const other = entries.reduce((sum, [id, weight]) => sum + (id === 'bubble' ? 0 : weight), 0);
  if (!other || !entries.some(([id]) => id === 'bubble')) throw Error('Unexpected Crab Kingdom pool');
  return entries.map(([id, weight]) => {
    const adjusted = id === 'bubble' ? total * 0.85 : (weight / other) * total * 0.15;
    return id + ':' + Number(adjusted.toFixed(9)) + ';';
  }).join('');
}

async function prepareSpawnMap(fs, mapId, adjust) {
  const compiled = 'world/' + mapId + '.compiled.json';
  const path = '/data/maps/' + compiled;
  const original = fs.readFile(path);
  const map = JSON.parse(new TextDecoder().decode(original));
  if (map.mapId !== mapId) throw Error('Unexpected map id ' + map.mapId);
  const updates = new Map();
  for (const area of map.spawnAreas) {
    const adjusted = adjust(area);
    if (adjusted !== area.mobs) updates.set(area.id, adjusted);
  }
  for (const area of [...map.spawnAreas, ...map.objects]) {
    if (!updates.has(area.id)) continue;
    area.mobs = updates.get(area.id);
    for (const properties of [area.properties, area.raw?.properties]) {
      const setting = properties?.find(prop => prop.name === 'mobs');
      if (setting) setting.value = area.mobs;
    }
  }
  const modified = new TextEncoder().encode(JSON.stringify(map));
  const digest = async bytes => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),
    byte => byte.toString(16).padStart(2, '0')).join('');
  const [before, after] = await Promise.all([digest(original), digest(modified)]);
  for (const file of ['index.json', 'report.json']) {
    const metadataPath = '/data/maps/' + file;
    let metadata = fs.readFile(metadataPath, {encoding:'utf8'});
    if (!metadata.includes(before)) throw Error(mapId + ' checksum missing from ' + file);
    const entry = ',"compiled":"' + compiled + '"';
    metadata = metadata.replaceAll(before, after)
      .replace('"bytes":' + original.length + entry, '"bytes":' + modified.length + entry);
    fs.writeFile(metadataPath,metadata);
  }
  fs.writeFile(path,modified);
  return updates.size;
}

function runSimulation() {
  'use strict';
  const params = new URL(location.href).searchParams;
  const slot = params.get('slot') || 'default';
  if (slot !== 'default' && !/^[a-f\d-]{36}$/.test(slot)) throw Error('Invalid save slot');
  const saveDir = '/save';

  function configureNewProfile(module) {
    if (slot === 'default') return;
    const level = Number(params.get('level'));
    if (!Number.isInteger(level) || level < 1 || level > 200) throw Error('Invalid starting level');
    const thresholds = new BigInt64Array(module.HEAPU8.buffer, 67512, 200);
    module.asm.initialXp.value = thresholds[level - 1];
    const catalog = JSON.parse(module.FS.readFile('/data/catalog/catalog.json', {encoding:'utf8'}));
    const clauses = [];
    if (params.get('all') === '1') {
      for (const petal of catalog.petals) {
        const rarities = petal.rarities.filter(row => row.status === 'exported').map(row => row.rarity);
        if (rarities.length) clauses.push('(?2=' + petal.id + ' AND ?3 IN (' + rarities.join(',') + '))');
      }
    }
    const sql = 'INSERT INTO inventory(account,type,rarity,count) SELECT ?1,?2,?3,?4 WHERE ' +
      (clauses.join(' OR ') || '0') +
      ' ON CONFLICT(account,type,rarity) DO UPDATE SET count=max(count,excluded.count)';
    const bytes = new TextEncoder().encode(sql + '\0');
    const ptr = module._malloc(bytes.length);
    if (!ptr) throw Error('Could not allocate starter inventory');
    module.HEAPU8.set(bytes, ptr);
    module.asm.inventorySql.value = ptr;
  }
  const observe = item => postMessage({type:'log', item});
  const host = {
    module: null,
    sockets: new Map(),
    scratch: 0,
    scratchSize: 1 << 20,
    lengthPtr: 0,
  };

  // Apply corrections to the in-memory Emscripten files before the host parses
  // them. The original data archive and all saved guest profiles stay intact.
  function preparePetals(fs) {
    const catalogPath = '/data/catalog/catalog.json';
    const behaviorPath = '/data/behaviors/behaviors.json';
    const read = path => JSON.parse(fs.readFile(path, {encoding:'utf8'}));
    const clockPath = "/data/rules/rules.json";
    const clock = read(clockPath);
    clock.parameters["simulation.stepMs"].value = 25;
    clock.parameters["simulation.maxCatchUpSteps"].value = 16;
    fs.writeFile(clockPath, JSON.stringify(clock));
    const catalog = read(catalogPath);
    const dropRate = readDropRate(params.get('dropRate'));
    let scaledDrops = 0;
    let configuredRolls = 0;
    if (dropRate !== 1) {
      for (const mob of catalog.mobs) {
        if (!Array.isArray(mob.drops)) continue;
        scaledDrops += mob.drops.length;
        mob.drops = expandDropRolls(mob.drops, dropRate);
        configuredRolls += mob.drops.length;
      }
    }
    observe({kind:'drop-rate', multiplier:dropRate, scaledDrops, configuredRolls});
    const behaviors = read(behaviorPath);
    const rules = behaviors.petals;
    const touched = new Set();
    let tiers = 0, inherited = 0;
    for (const petal of catalog.petals) {
      if (!rules[petal.sid]) throw Error('Missing petal behavior: ' + petal.sid);
      let previous = {};
      for (const row of petal.rarities) {
        if (row.status !== 'exported') { previous = {}; continue; }
        tiers++;
        // Tooltip stats form a group. A new tooltip replaces the old one;
        // e.g. never carry a low-tier special attribute to a new tooltip.
        const stats = row.derived ??= {};
        const carry = ['reloadMs','activationMs','numCopies','spawnManaCost'];
        if (!row.raw?.tooltip && !stats.attributes) {
          carry.push('attributes','body','health','damage','heal','healPerSecond',
                     'durationSeconds','radius','damageRange');
        }
        for (const key of carry) {
          if (stats[key] === undefined && previous[key] !== undefined) {
            stats[key] = previous[key];
            touched.add(petal.sid);
            inherited++;
          }
        }
        previous = stats;
      }
    }
    // Only use shared constants when the per-rarity exports agree.
    function constant(sid, get) {
      const rows = catalog.petals.find(p => p.sid === sid).rarities;
      const values = rows.filter(r => r.status === 'exported').map(r=>get(r.derived));
      if (!values.length || values.some(n=>!Number.isFinite(n) || Math.abs(n-values[0]) > 1e-5))
        throw Error('Inconsistent petal attribute: '+sid);
      return +values[0].toFixed(5);
    }
    const poison = d => d.attributes.poison_duration_seconds;
    rules.pincer.params.poisonSeconds = constant('pincer', poison);
    Object.assign(rules.grapes.params, {poisonSeconds:constant('grapes',poison), bounces:0});
    rules.grapes.activation = rules.peas.activation;
    rules.blueberries.params.chain = 0;
    rules.magic_stick.params.count = constant('magic_stick', d=>d.attributes.spawn_no_rarity[0]);
    // An orbiting stinger and corn are contact petals, not launchers.
    for (const id of ['stinger','corn','sand']) {
      delete rules[id].params.speed;
      delete rules[id].params.lifetime;
    }
    // These values scale with rarity. Leave the per-tier catalog as the source
    // instead of applying Unusual's fixed fallback to the whole family.
    for (const id of ['leaf','starfish','yucca','monstera']) delete rules[id].params.healPerSecond;
    delete rules.web.params.radius;
    delete rules.lightning.params.bounces;
    delete rules.bur.params.armorDebuff;
    fs.writeFile(catalogPath,JSON.stringify(catalog));
    fs.writeFile(behaviorPath,JSON.stringify(behaviors));
    observe({kind:'petal-data', petals:catalog.petals.length, tiers, inherited, expanded:touched.size});
  }
  function bootHost() {
    const started = createWorldModule({
      locateFile: (name) => '/world/' + name,
      print: () => {},
      printErr: (line) => {
        observe({ kind: 'host-stderr', line: String(line).slice(0, 400) });
      },
    });
    return started.then(async module => {
      const areas = await prepareSpawnMap(module.FS, 'ant_hell', area => favorAntWorkers(area.mobs));
      observe({kind:'ant-hell-workers', areas});
      const bubbleAreas = await prepareSpawnMap(module.FS, 'ocean', favorCrabKingdomBubbles);
      observe({kind:'crab-kingdom-bubbles', areas:bubbleAreas});
      return module;
    }).then(
      (module) =>
        new Promise((resolve, reject) => {
          preparePetals(module.FS);
          // The native host always opens /save/guests.sqlite. Keep that
          // virtual path and route IndexedDB to the selected slot's database.
          if (slot !== 'default') {
            const getDB = module.IDBFS.getDB;
            module.IDBFS.getDB = (name, callback) => getDB.call(module.IDBFS,
              name === saveDir ? saveDir + '-' + slot : name, callback);
          }
          module.FS.mkdir(saveDir);
          module.FS.mount(module.IDBFS, {}, saveDir);
          module.FS.syncfs(true, (error) => {
            if (error) {
              reject(new Error('无法读取存档 ' + error));
              return;
            }
            try { configureNewProfile(module); } catch (error) { reject(error); return; }
            module.SCRATCH = module._malloc(host.scratchSize);
            host.scratch = module._malloc(host.scratchSize);
            host.lengthPtr = module._malloc(4);
            const ok = module._world_offline_boot('/data', saveDir + '/guests.sqlite');
            if (!ok) {
              reject(new Error(module.UTF8ToString(module._world_offline_last_error())));
              return;
            }
            host.module = module;
            resolve(module);
          });
        }),
    );
  }


  let saving = false, pending = false, switchRequest = null;
  function persist() {
    if (!host.module) return;
    if (saving) { pending = true; return; }
    saving = true;
    host.module.FS.syncfs(false, error => {
      saving = false;
      if (error) observe({kind:'save-write-failed', error:String(error)});
      if (pending) { pending = false; persist(); }
      else if (switchRequest !== null) {
        postMessage({type:'switch-saved',id:switchRequest,error:error ? String(error) : ''});
        switchRequest = null;
        if (error) { paused = false; next = performance.now() + 25; }
      }
    });
  }

  function pump(id, conn) {
    const mod = host.module;
    const count = mod._world_offline_frame_count(conn);
    for (let i=0; i<count; i++) {
      const ptr = mod._world_offline_frame(conn,i,host.lengthPtr);
      if (!ptr) continue;
      const size = mod.HEAP32[host.lengthPtr >> 2];
      const buffer = mod.HEAPU8.slice(ptr,ptr+size).buffer;
      postMessage({type:'frame', id, buffer}, [buffer]);
    }
    if (count) mod._world_offline_consume(conn);
    if (mod._world_offline_closing(conn)) closeSocket(id);
  }

  function closeSocket(id) {
    const conn = host.sockets.get(id);
    if (!conn) return;
    host.sockets.delete(id);
    host.module._world_offline_close(conn);
    postMessage({type:'closed', id});
    persist();
  }

  let paused = false, next = 0, previous = 0, peak = 0, total = 0, steps = 0;
  function snapshot() {
    const mod = host.module;
    const diagnostic = JSON.parse(mod.UTF8ToString(mod._world_offline_diagnostic()));
    const files = mod.FS.readdir(saveDir).filter(name=>name!=='.' && name!=='..')
      .map(name=>({name,size:mod.FS.stat(saveDir+'/'+name).size}));
    postMessage({type:'status', diagnostic, files, stats:{
      sampledAt: performance.now(),
      meanStepMs: total/Math.max(steps,1), peakStepMs:peak, steps
    }});
    steps = peak = total = 0;
  }

  self.onmessage = ({data}) => {
    const {type,id,buffer} = data;
    const mod = host.module;
    try {
      if (type==='resume-save') { switchRequest = null; paused = false; next = performance.now()+25; return; }
      if (switchRequest !== null) return;
      if (type==='switch-save') {
        paused = true;
        switchRequest = id;
        persist();
        return;
      }
      if (type==='visibility') {
        paused = data.hidden;
        if (paused) persist();
        else next = performance.now()+25;
      } else if (type==='save') persist();
      else if (type==='open') {
        const conn = mod._world_offline_open();
        if (!conn) throw Error('World refused a new connection');
        host.sockets.set(id,conn);
        postMessage({type:'open',id});
      } else if (type==='close') closeSocket(id);
      else if (type==='send') {
        const conn = host.sockets.get(id);
        if (!conn) return;
        mod.HEAPU8.set(new Uint8Array(buffer),host.scratch);
        mod._world_offline_send(conn,host.scratch,buffer.byteLength);
        pump(id,conn);
      } else if (type==='health') {
        const body = JSON.parse(mod.UTF8ToString(mod._world_offline_http('/world/health')));
        postMessage({type,id,body,code:mod._world_offline_http_status('/world/health')});
      }
    } catch (error) {
      postMessage({type:'error',id,error:String(error)});
      closeSocket(id);
    }
  };

  // A posted task avoids the nested timer clamp when a tick runs late.
  const resume = new MessageChannel();
  resume.port1.onmessage = step;
  function step() {
    const now = performance.now();
    if (paused) return setTimeout(step,100);
    if (now + 0.5 < next) return setTimeout(step,Math.ceil(next-now));
    try {
      const mod = host.module;
      mod._world_offline_step(0.025);
      const reload = mod.asm.petalReload.value;
      if (reload !== previous) { previous = reload; postMessage({type:'reload',reload}); }
      for (const [id,conn] of host.sockets) pump(id,conn);
    } catch (error) { observe({kind:'step-failed',error:String(error)}); }
    const end = performance.now();
    steps++;
    total += end-now;
    peak = Math.max(peak,end-now);
    // Limit backlog after a long OS stall. Process input between ticks.
    next = Math.max(next+25,end-100);
    if (next <= end) resume.port2.postMessage(null);
    else setTimeout(step,Math.ceil(next-end));
  }

  async function startHost() {
    if (navigator.locks) {
      await new Promise((resolve, reject) => {
        navigator.locks.request('florr-offline:' + slot, {ifAvailable:true}, lock => {
          if (!lock) { reject(Error('此存档已在另一个标签页打开')); return; }
          resolve();
          return new Promise(() => {});
        }).catch(reject);
      });
    }
    await bootHost();
  }
  startHost().then(() => {
    snapshot();
    postMessage({type:'ready'});
    next = performance.now()+25;
    setTimeout(step,25);
    setInterval(()=>{if(!paused) snapshot()},500);
    setInterval(()=>{if(!paused) persist()},3000);
  }).catch(error=>postMessage({type:'error',error:String(error)}));
}

function getLanMode() {
  const value = new URL(location.href).searchParams.get('lan');
  if (['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname)) {
    return value === 'host' || value === 'join' ? value : '';
  }
  return value === 'join' || /^\d+\.\d+\.\d+\.\d+$/.test(location.hostname) ? 'join' : '';
}

function lanSocketUrl(path) {
  return (location.protocol === 'https:' ? 'wss://' : 'ws://') + location.host + path;
}

// The guest adapter maps each simulated socket to one LAN connection.
function createLanGuest(NativeWebSocket) {
  const sockets = new Map();
  let available = false;
  const guest = {
    onmessage: null,
    emit: data => guest.onmessage?.({data}),
    postMessage({type, id, buffer}) {
      if (type === 'health') {
        guest.emit({type:'health', id, body:{running:available, lan:true}, code:available ? 200 : 503});
        return;
      }
      if (type === 'open') {
        const socket = new NativeWebSocket(lanSocketUrl('/lan/play'));
        socket.binaryType = 'arraybuffer';
        sockets.set(id,socket);
        socket.onopen = () => guest.emit({type:'open',id});
        socket.onmessage = event => guest.emit({type:'frame',id,buffer:event.data});
        socket.onclose = () => {
          sockets.delete(id);
          guest.emit({type:'closed',id});
        };
        return;
      }
      const socket = sockets.get(id);
      if (type === 'close') socket?.close();
      if (type === 'send' && socket?.readyState === 1) {
        if (socket.bufferedAmount > 2 ** 20) socket.close(4001, 'Slow connection');
        else socket.send(buffer);
      }
    }
  };
  const fetchStatus = window.fetch.bind(window);
  (async () => {
    for (let attempt = 0; attempt < 45; attempt++) {
      try {
        const response = await fetchStatus('/lan/status', {cache:'no-store', signal:AbortSignal.timeout(3000)});
        if (response.ok && (await response.json()).ready) {
          available = true;
          guest.emit({type:'ready'});
          return;
        }
      } catch {}
      await new Promise(resolve => setTimeout(resolve,1000));
    }
    guest.emit({type:'error',error:'房主尚未开启联机世界，开启后请刷新此页。'});
  })();
  return guest;
}

// The host tab keeps its worker and local database. Negative IDs are reserved
// for connections owned by the relay and never collide with local sockets.
function connectLanHost(NativeWebSocket, worker, report) {
  const peers = new Map();
  const link = new NativeWebSocket(lanSocketUrl('/lan/host'));
  link.binaryType = 'arraybuffer';
  link.onopen = () => report('host-connected');
  link.onmessage = ({data}) => {
    if (!(data instanceof ArrayBuffer) || data.byteLength < 5) return;
    const header = new DataView(data);
    const id = -header.getInt32(1,true);
    const kind = header.getUint8(0);
    if (id >= 0) return;
    if (kind === 1) {
      peers.set(id,{ready:false,queued:[],bytes:0});
      worker.postMessage({type:'open',id});
    } else if (kind === 2) {
      peers.delete(id);
      worker.postMessage({type:'close',id});
    } else if (kind === 3 && peers.has(id)) {
      const peer = peers.get(id);
      const buffer = data.slice(5);
      if (buffer.byteLength > 2 ** 20 || peer.bytes + buffer.byteLength > 2 ** 20) {
        closePeer(id);
      } else if (peer.ready) {
        worker.postMessage({type:'send',id,buffer},[buffer]);
      } else {
        peer.queued.push(buffer);
        peer.bytes += buffer.byteLength;
      }
    }
  };
  link.onclose = () => {
    for (const id of peers.keys()) worker.postMessage({type:'close',id});
    peers.clear();
    report('host-disconnected');
  };
  function send(kind, id, buffer) {
    if (link.readyState !== 1) return;
    if (link.bufferedAmount > 8 * 2 ** 20) {
      link.close(4001, 'Slow relay');
      return;
    }
    const packet = new Uint8Array(5 + (buffer?.byteLength || 0));
    const header = new DataView(packet.buffer);
    header.setUint8(0,kind);
    header.setInt32(1,-id,true);
    if (buffer) packet.set(new Uint8Array(buffer),5);
    link.send(packet);
  }
  function closePeer(id) {
    peers.delete(id);
    worker.postMessage({type:'close',id});
    send(2,id);
  }
  return ({type,id,buffer}) => {
    const peer = peers.get(id);
    if (!peer) return;
    if (type === 'open') {
      peer.ready = true;
      for (const queued of peer.queued)
        worker.postMessage({type:'send',id,buffer:queued},[queued]);
      peer.queued.length = 0;
      peer.bytes = 0;
    } else if (type === 'frame') send(3,id,buffer);
    else if (type === 'closed' || type === 'error') closePeer(id);
  };
}

function connectClient(profiles, lanMode) {
  'use strict';
  if (window.__worldOffline) throw new Error('World offline adapter already installed');

  const SERVER_ID = 'world-map-0';
  const LATENCY_ID = 'world-latency';
  const SOCKET_PREFIX = '/world/socket/';

  const log = [];
  const observe = (event) => {
    const item = Object.freeze({ time: performance.now(), ...event });
    if (log.length < 2048) log.push(item);
    window.__worldObserve?.(item);
  };

  const status = (text) => {
    const node = document.getElementById('local-network-status');
    if (!node) return;
    node.textContent = text;
    node.hidden = !text;
  };


  const {id:slot, level, all} = profiles.current;
  let dropRate = 1;
  try { dropRate = readDropRate(window.offlineClientRead('offlineDropRate')); } catch {}
  const query = new URLSearchParams({slot, level, all:all ? '1' : '0', dropRate});
  const NativeWebSocket = window.WebSocket;
  const worker = lanMode === 'join'
    ? createLanGuest(NativeWebSocket)
    : new Worker('/offline.js?' + query,{name:'Offline simulation'});
  let relayMessage;
  let resolveReady, rejectReady, nextId = 0;
  const requests = new Map();
  const host = {
    sockets:new Map(),
    ready:new Promise((ok,fail)=>{resolveReady=ok; rejectReady=fail}),
    diagnostic:{running:false}, stats:{}, files:null
  };
  const persist = () => worker.postMessage({type:'save'});
  const visibility = () => worker.postMessage({type:'visibility',hidden:lanMode !== 'host' && document.hidden});
  document.addEventListener('visibilitychange',visibility);
  window.addEventListener('pagehide',persist);
  function failed(message) {
    status('Offline world failed: '+message);
    observe({kind:'host-failed',error:message});
    rejectReady(Error(message));
    for (const socket of host.sockets.values()) socket._fail(Error(message));
    for (const resolve of requests.values()) resolve(jsonResponse({error:message},503));
    requests.clear();
  }
  worker.onerror = e => failed(e.message);
  let reload = 1;
  function syncReload() {
    const timer = window.Module?.asm?.petalReload;
    if (timer) timer.value = reload;
  }
  worker.onmessage = ({data}) => {
    const {type,id} = data;
    if (id < 0) { relayMessage?.(data); return; }
    const socket = host.sockets.get(id);
    switch(type) {
      case 'switch-saved':
        requests.get(id)?.(data.error);
        requests.delete(id);
        break;
      case 'ready':
        status('');
        observe({kind:'host-ready'});
        visibility();
        if (lanMode === 'host') {
          relayMessage = connectLanHost(NativeWebSocket,worker, state => {
            observe({kind:'lan',state});
            status(state === 'host-connected' ? '' : '局域网房主连接已断开，请确认启动窗口正在运行并刷新。');
          });
        }
        resolveReady(window.__worldOffline);
        break;
      case 'status':
        host.diagnostic=data.diagnostic;
        host.files=data.files;
        host.stats=data.stats;
        syncReload();
        break;
      case 'reload': reload=data.reload;syncReload();break;
      case 'log': observe(data.item);break;
      case 'open':
        if (!socket) { worker.postMessage({type:'close',id}); break; }
        socket._conn=id;
        socket.readyState=1;
        socket.onopen?.({type:'open',target:socket});
        for(const bytes of socket._outbox) socket._transmit(bytes);
        socket._outbox.length=0;
        break;
      case 'frame': socket?._deliver(data.buffer);break;
      case 'closed': socket?._serverClose();break;
      case 'health':
        requests.get(id)?.(jsonResponse(data.body,data.code));
        requests.delete(id);
        break;
      case 'error':
        if (socket) socket._fail(Error(data.error));
        else failed(data.error);
        break;
    }
  };

  // ------------------------------------------------------------- Discovery
  //
  // Discovery answers are static JSON files, and the adapter only rewrites the
  // request URL. Synthesising an XHR response would mean shadowing status and
  // response, which Chromium allows on the instance but Safari may keep
  // non-configurable. A rewritten URL works on every engine and on any static
  // host, because the files ship with the site.

  function discoveryTarget(pathname) {
    if (pathname === '/world/discovery/endpoint/latency/findEach/') {
      return '/world/discovery/latency.json';
    }
    const endpoint = /^\/world\/discovery\/endpoint\/(florrio-map-(\d)-green)\/findEach\/$/.exec(
      pathname,
    );
    if (endpoint) {
      // Only map-0 has an authority in this build; the others stay empty so the
      // client keeps offering just the map it can actually join.
      return endpoint[2] === '0' ? '/world/discovery/map-0.json' : '/world/discovery/empty.json';
    }
    const server = /^\/world\/discovery\/server\/([a-zA-Z0-9_-]{1,64})\/?$/.exec(pathname);
    if (server) {
      return server[1] === SERVER_ID ? '/world/discovery/server.json' : '/world/discovery/missing.json';
    }
    return null;
  }

  function jsonResponse(body, code) {
    return new Response(JSON.stringify(body), {
      status: code,
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  }

  const nativeFetch = window.fetch.bind(window);
  window.fetch = function offlineFetch(input, init) {
    let target;
    try {
      target = new URL(typeof input === 'string' ? input : input.url, location.href);
    } catch {
      return nativeFetch(input, init);
    }
    if (target.pathname === '/world/health') {
      return host.ready.then(()=>new Promise(resolve=>{
        const id = ++nextId;
        requests.set(id,resolve);
        worker.postMessage({type:'health',id});
      }));
    }
    return nativeFetch(input, init);
  };

  // ------------------------------------------------------------- WebSocket

  class LocalWorldSocket {
    constructor(url) {
      this.url = url;
      this.binaryType = 'arraybuffer';
      this.readyState = 0;
      this.bufferedAmount = 0;
      this.onopen = null;
      this.onmessage = null;
      this.onerror = null;
      this.onclose = null;
      this._conn = 0;
      this._closed = false;
      this._outbox = [];
      this._latency = url.endsWith(LATENCY_ID);
      this._id=++nextId;
      host.sockets.set(this._id,this);

      if (this._latency) {
        // Region probes are one byte in, one byte out, and never reach the
        // simulation. Answer them locally so latency discovery succeeds even
        // though no socket exists.
        queueMicrotask(() => {
          if (this._closed) return;
          this.readyState = 1;
          this.onopen?.({ type: 'open', target: this });
        });
        return;
      }

      host.ready.then(()=>{
        if (!this._closed) worker.postMessage({type:'open',id:this._id});
      }).catch(error=>this._fail(error));
    }

    send(data) {
      if (this._closed) return;
      if (this._latency) {
        queueMicrotask(() => {
          if (!this._closed) this._deliver(new Uint8Array([0]).buffer);
        });
        return;
      }
      const bytes =
        data instanceof ArrayBuffer
          ? new Uint8Array(data)
          : new Uint8Array(data.buffer, data.byteOffset, data.byteLength);
      if (this._conn === 0) {
        this._outbox.push(bytes.slice());
        return;
      }
      this._transmit(bytes);
    }

    close() {
      this._teardown(true);
    }

    _transmit(bytes) {
      if (this._closed || !this._conn) return;
      if (bytes.length > (1<<20)) return this._fail(Error('Oversized frame'));
      // Emscripten's view aliases live memory, so transfer a copy.
      const buffer = bytes.slice().buffer;
      worker.postMessage({type:'send',id:this._id,buffer},[buffer]);
    }

    _deliver(buffer) {
      if (this._closed) return;
      this.onmessage?.({ type: 'message', data: buffer, target: this });
    }

    _serverClose() {
      this._teardown(false);
    }

    _fail(error) {
      observe({ kind: 'socket-failed', error: String(error) });
      this.onerror?.({ type: 'error', target: this });
      this._teardown(false);
    }

    _teardown(withEvent) {
      if (this._closed) return;
      this._closed = true;
      this.readyState = 3;
      host.sockets.delete(this._id);
      if (this._conn) worker.postMessage({type:'close',id:this._conn});
      this._conn = 0;
      this.onclose?.({type:'close',code:1000,wasClean:true,target:this});
    }
  }

  function OfflineWebSocket(url, protocols) {
    const target = new URL(String(url), location.href);
    if (target.pathname.startsWith(SOCKET_PREFIX)) {
      return new LocalWorldSocket(target.href);
    }
    return new NativeWebSocket(url, protocols);
  }
  OfflineWebSocket.prototype = NativeWebSocket.prototype;
  OfflineWebSocket.CONNECTING = 0;
  OfflineWebSocket.OPEN = 1;
  OfflineWebSocket.CLOSING = 2;
  OfflineWebSocket.CLOSED = 3;
  window.WebSocket = OfflineWebSocket;

  // ------------------------------------------------------------- Local seams

  // The frozen runtime only finishes renderer initialisation when its hostname
  // bridge reports "localhost". There is no address to report here, so hand it
  // the value the verified desktop path already uses.
  function socketUrl(value) {
    const url = new URL(value);
    let id = '';
    if (['ws:', 'wss:'].includes(url.protocol) && url.pathname === '/' && !url.search) {
      const match = /^([a-zA-Z0-9_-]{1,64})\.s\.m28n\.net$/.exec(url.hostname);
      if (match) id = match[1];
      if (url.protocol === 'ws:' && url.hostname === '127.0.0.1' && url.port === '443') {
        id = SERVER_ID;
      }
    }
    if (!id) throw new Error('Unsupported World socket URL: ' + url.hostname);
    observe({ kind: 'socket', original: value, mapped: id });
    return 'ws://localhost' + SOCKET_PREFIX + encodeURIComponent(id);
  }

  function httpUrl(value) {
    const url = new URL(value, location.href);
    if (url.hostname === 'api.n.m28.io') {
      if (
        /^\/endpoint\/(?:florrio-map-[0-9]-green|latency)\/findEach\/$/.test(url.pathname) ||
        /^\/server\/[a-zA-Z0-9_-]{1,64}\/?$/.test(url.pathname)
      ) {
        const mapped = '/world/discovery' + url.pathname;
        const target = discoveryTarget(mapped);
        if (target) {
          observe({ kind: 'discovery', path: mapped, target });
          return new URL(target, location.href).href;
        }
      }
    }
    return value;
  }

  Object.defineProperty(window, '__worldNetworkLog', { value: log });
  Object.defineProperty(window, '__worldOffline', {
    value: Object.freeze({
      version: 2,
      ready: () => host.ready,
      diagnostic: () => host.diagnostic,
      stats: () => host.stats,
      sockets: () => host.sockets.size,
      saveFile: () => host.files,
      persist,
      saveBeforeSwitch: () => host.ready.then(() => new Promise(resolve => {
        const id = ++nextId;
        requests.set(id, resolve);
        worker.postMessage({type:'switch-save', id});
      }), () => ''),
      resumeAfterSwitch: () => worker.postMessage({type:'resume-save'}),
    }),
  });
  Object.defineProperty(window, '__worldLocal', {
    value: Object.freeze({
      http: httpUrl,
      socket: socketUrl,
      hostname: 'localhost',
    }),
  });

  // The start page renders before the host is ready; keep the player informed
  // instead of showing a silent black screen.
  status('Starting offline world…');
}

function openProfiles() {
  const listKey = 'florrio.offline.profiles';
  const activeKey = 'florrio.offline.active';
  const original = {id:'default', name:'默认存档'};
  const menu = document.getElementById('profile-menu');
  const button = document.getElementById('profile-open');
  const select = document.getElementById('profile-list');
  const form = document.getElementById('profile-create');
  const message = document.getElementById('profile-message');
  let profiles = [original];
  let current = original;
  try {
    const saved = JSON.parse(localStorage.getItem(listKey) || '[]');
    if (Array.isArray(saved)) {
      profiles.push(...saved.filter(p => p && /^[a-f\d-]{36}$/.test(p.id) &&
        typeof p.name === 'string' && Number.isInteger(p.level) && p.level >= 1 && p.level <= 200));
    }
    current = profiles.find(p => p.id === localStorage.getItem(activeKey)) || original;
  } catch {
    message.textContent = '无法读取本地存档列表';
  }
  for (const profile of profiles) select.add(new Option(profile.name, profile.id));
  select.value = current.id;
  button.textContent = '存档 · ' + current.name;
  button.onclick = () => menu.showModal();
  menu.addEventListener('keydown', event => event.stopPropagation());
  menu.addEventListener('keyup', event => event.stopPropagation());

  async function loadProfile(profile, create) {
    if (!profile || (profile.id === current.id && !create)) { menu.close(); return; }
    const controls = menu.querySelectorAll('input, button, select');
    for (const control of controls) control.disabled = true;
    message.textContent = '正在保存并切换…';
    let pendingTimer;
    try {
      const saved = await Promise.race([
        window.__worldOffline.saveBeforeSwitch(),
        new Promise((_, reject) => {
          pendingTimer = setTimeout(() => reject(Error('等待存档超时，请重试')), 12000);
        })
      ]);
      if (saved) throw Error('保存失败 ' + saved);
      if (create) localStorage.setItem(listKey, JSON.stringify([...profiles.slice(1),profile]));
      localStorage.setItem(activeKey, profile.id);
      location.reload();
    } catch (error) {
      message.textContent = error.message;
      window.__worldOffline.resumeAfterSwitch();
      for (const control of controls) control.disabled = false;
    } finally {
      clearTimeout(pendingTimer);
    }
  }
  document.getElementById('profile-load').onclick = () =>
    loadProfile(profiles.find(profile => profile.id === select.value), false);
  form.onsubmit = event => {
    event.preventDefault();
    const name = form.elements.profileName.value.trim();
    if (!name) { message.textContent = '请输入存档名称'; return; }
    loadProfile({
      id:crypto.randomUUID(),
      name,
      level:form.elements.level.valueAsNumber,
      all:form.elements.all.checked
    }, true);
  };
  return {current};
}

function installShopDropSetting() {
  const canvas = document.getElementById('canvas');
  const button = document.getElementById('shop-drop-open');
  const dialog = document.getElementById('shop-drop-dialog');
  const form = document.getElementById('shop-drop-form');
  const input = form.elements.rate;
  const message = document.getElementById('shop-drop-message');
  const storageKey = window.offlineClientKey('offlineDropRate');
  let current = 1;
  try { current = readDropRate(localStorage.getItem(storageKey)); } catch {}
  button.textContent = '掉落 ' + current.toFixed(1) + '×';
  button.onclick = () => {
    input.value = current.toFixed(1);
    message.textContent = '';
    dialog.showModal();
  };
  dialog.addEventListener('keydown', event => event.stopPropagation());
  dialog.addEventListener('keyup', event => event.stopPropagation());
  form.onsubmit = async event => {
    event.preventDefault();
    const chosen = readDropRate(input.value);
    if (chosen === current) { dialog.close(); return; }
    input.disabled = form.querySelector('button').disabled = true;
    message.textContent = '正在保存进度并重新载入…';
    let timeout;
    try {
      const error = await Promise.race([
        window.__worldOffline.saveBeforeSwitch(),
        new Promise((_, reject) => {
          timeout = setTimeout(() => reject(Error('等待存档超时，请重试')), 12000);
        })
      ]);
      if (error) throw Error('保存失败 ' + error);
      localStorage.setItem(storageKey, chosen.toFixed(1));
      location.reload();
    } catch (error) {
      window.__worldOffline.resumeAfterSwitch();
      message.textContent = error.message;
      input.disabled = form.querySelector('button').disabled = false;
    } finally {
      clearTimeout(timeout);
    }
  };

  // The frozen client paints menus onto the game canvas. Find the bright
  // shop header and darker tab strip after input, sampling only a narrow strip.
  const strip = document.createElement('canvas');
  strip.width = 1;
  strip.height = 96;
  const pixels = strip.getContext('2d', {willReadFrequently:true});
  if (!pixels) return;
  let scheduled = false;
  function locateShop() {
    const box = canvas.getBoundingClientRect();
    if (!canvas.width || !box.width || !box.height || document.getElementById('joining')) {
      button.hidden = true;
      return;
    }
    const height = Math.min(box.height, Math.max(170, box.height * 0.42));
    pixels.drawImage(canvas, 20 * canvas.width / box.width, 0, 3 * canvas.width / box.width,
      height * canvas.height / box.height, 0, 0, 1, strip.height);
    const data = pixels.getImageData(0, 0, 1, strip.height).data;
    const matches = (row, red, green, blue) => Math.abs(data[row*4]-red) <= 4 &&
      Math.abs(data[row*4+1]-green) <= 4 && Math.abs(data[row*4+2]-blue) <= 4;
    for (let row = 3; row < strip.height - 6; row++) {
      if (!matches(row,102,194,88) || !matches(row+2,102,194,88) ||
          !matches(row-2,126,239,109) || !matches(row-3,126,239,109)) continue;
      let end = row + 3;
      while (end < strip.height && matches(end,102,194,88)) end++;
      if (end + 2 >= strip.height || !matches(end+2,126,239,109)) continue;
      button.style.left = (box.left + 14) + 'px';
      button.style.top = (box.top + row * height / strip.height + 4) + 'px';
      button.hidden = false;
      return;
    }
    button.hidden = true;
  }
  function scheduleScan() {
    if (scheduled) return;
    scheduled = true;
    setTimeout(() => requestAnimationFrame(() => {
      scheduled = false;
      locateShop();
    }), 100);
  }
  canvas.addEventListener('pointerup', scheduleScan);
  window.addEventListener('resize', scheduleScan);
  window.addEventListener('keyup', scheduleScan);
  // Keyboard shortcuts, touch and closing the panel with game input can
  // change the canvas during its opening or closing animation.
  setInterval(() => { if (!button.hidden && !document.hidden) scheduleScan(); }, 650);
}

function selectGuest() {
  const cover = document.getElementById('joining');
  const canvas = document.getElementById('canvas');
  const sample = document.createElement('canvas');
  sample.width = 200;
  sample.height = 160;
  const ctx = sample.getContext('2d', {willReadFrequently:true});
  const raf = window.requestAnimationFrame;
  let done = false, last = 0;
  function finish() {
    done = true;
    window.requestAnimationFrame = raf;
    cover?.remove();
  }
  function check(time) {
    if (done || time-last < 180) return;
    last = time;
    if (window.__worldNetworkLog?.some(e=>e.kind==='discovery'||e.kind==='host-failed')) return finish();
    if (!window.Module?.asm || !canvas.width) return;
    ctx.drawImage(canvas,0,0,200,160);
    const pixels = ctx.getImageData(0,0,200,160).data;
    let top = -1, bottom = -1, discord = false, apple = false;
    for (let y=40; y<112; y++) {
      let green=0, purple=0, black=0;
      for (let x=55;x<145;x++) {
        const i=(y*200+x)*4, r=pixels[i],g=pixels[i+1],b=pixels[i+2];
        if(r<85 && g>175 && b<85) green++;
        if(r<140 && g<145 && b>200) purple++;
        if(r<12 && g<12 && b<12) black++;
      }
      if (green>=6 && !discord) { if(top<0) top=y; bottom=y; }
      if(top>=0 && purple>=6) discord=true;
      if(discord && black>=6) apple=true;
    }
    if (!apple || bottom<top) return;
    const rect=canvas.getBoundingClientRect();
    const send=(type,buttons)=>canvas.dispatchEvent(new MouseEvent(type,{
      bubbles:true, cancelable:true, view:window, button:0, buttons,
      clientX:rect.left+rect.width/2,clientY:rect.top+rect.height*(top+bottom+1)/320
    }));
    send('mousemove',0);
    send('mousedown',1);
    setTimeout(()=>send('mouseup',0),70);
  }
  window.requestAnimationFrame = function(callback) {
    return raf.call(window,time=>{callback(time); check(time);});
  };
  // Slow WASM startup should not expose the account chooser.
  window.__worldOffline.ready().then(() => {
    setTimeout(() => {
      if (done) return;
      if (window.__worldNetworkLog.some(e=>e.kind==='discovery')) return finish();
      const retry = document.createElement('button');
      retry.textContent = '本地游客连接超时，点击重试';
      retry.onclick = () => location.reload();
      cover?.replaceChildren(retry);
    },15000);
  }, finish);
}

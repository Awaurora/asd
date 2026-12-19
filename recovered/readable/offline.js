// Offline transport for the frozen client.
//
// The production adapter (web/local.js) maps the client's network calls onto a
// real HTTP origin, which requires a server process. This adapter keeps the same
// two seams - the discovery fetch and the World socket - but resolves them
// inside the page against the WebAssembly host in world/world.js. The client
// cannot tell the difference: it still sends and receives the same binary
// frames through the same WebSocket object.
//
// Load order matters. This file installs its shims synchronously, before
// client.js runs. The Wasm host boots in the background; sockets and fetches
// queue against that promise instead of blocking the script.
(() => {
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

  // Match the desktop adapter: the tutorial is a first-run overlay that expects
  // a mouse, and this host already has a signed-in guest. Applying the same flag
  // keeps both entry points identical instead of adding or removing content.
  try {
    window.localStorage?.setItem('florrio_tutorial', 'complete');
  } catch {
    // Private browsing can refuse storage; the tutorial simply shows.
  }

  const status = (text) => {
    const node = document.getElementById('local-network-status');
    if (!node) return;
    node.textContent = text;
    node.hidden = !text;
  };

  // ---------------------------------------------------------------- Wasm host

  const host = {
    module: null,
    ready: null,
    error: null,
    sockets: new Set(),
    scratch: 0,
    scratchSize: 1 << 20,
    lengthPtr: 0,
  };

  function bootHost() {
    const started = createWorldModule({
      locateFile: (name) => '/world/' + name,
      print: () => {},
      printErr: (line) => {
        observe({ kind: 'host-stderr', line: String(line).slice(0, 400) });
      },
    });
    return started.then(
      (module) =>
        new Promise((resolve, reject) => {
          module.FS.mkdir('/save');
          module.FS.mount(module.IDBFS, {}, '/save');
          module.FS.syncfs(true, (error) => {
            if (error) {
              // A missing or corrupt store must not stop play; the host creates
              // a fresh database when the file is absent.
              observe({ kind: 'save-load-failed', error: String(error) });
            }
            module.SCRATCH = module._malloc(host.scratchSize);
            host.scratch = module._malloc(host.scratchSize);
            host.lengthPtr = module._malloc(4);
            const ok = module._world_offline_boot('/data', '/save/guests.sqlite');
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

  host.ready = bootHost().catch((error) => {
    host.error = error;
    status('Offline world failed to start: ' + error.message);
    observe({ kind: 'host-failed', error: String(error) });
    throw error;
  });

  // Persist the guest database. The simulation commits to SQLite in memory;
  // syncing on a timer moves it into IndexedDB so progress survives a reload.
  function persist() {
    if (!host.module) return;
    host.module.FS.syncfs(false, (error) => {
      if (error) observe({ kind: 'save-write-failed', error: String(error) });
    });
  }

  function pumpscheduled() {
    if (pumpPending) return;
    pumpPending = true;
    queueMicrotask(() => {
      pumpPending = false;
      pumpFrames();
    });
  }
  let pumpPending = false;

  function pumpFrames() {
    const module = host.module;
    if (!module) return;
    for (const socket of host.sockets.values()) {
      if (socket._conn === 0) continue;
      const count = module._world_offline_frame_count(socket._conn);
      for (let index = 0; index < count; index += 1) {
        const pointer = module._world_offline_frame(socket._conn, index, host.lengthPtr);
        if (!pointer) continue;
        const length = module.HEAP32[host.lengthPtr >> 2];
        // Copy out before the next frame can grow or reallocate the heap.
        const bytes = module.HEAPU8.slice(pointer, pointer + length);
        socket._deliver(bytes.buffer);
      }
      if (count > 0) module._world_offline_consume(socket._conn);
      if (module._world_offline_closing(socket._conn)) socket._serverClose();
    }
  }

  function startClock(module) {
    let last = performance.now();
    const frame = (now) => {
      const delta = Math.min(Math.max(now - last, 0) / 1000, 0.5);
      last = now;
      try {
        module._world_offline_step(delta);
      } catch (error) {
        observe({ kind: 'step-failed', error: String(error) });
      }
      pumpFrames();
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
    setInterval(persist, 5000);
    window.addEventListener('pagehide', persist);
    window.addEventListener('beforeunload', persist);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') persist();
    });
  }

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
      return host.ready.then((module) => {
        const body = module.UTF8ToString(module._world_offline_http('/world/health'));
        return jsonResponse(JSON.parse(body), module._world_offline_http_status('/world/health'));
      });
    }
    return nativeFetch(input, init);
  };

  // ------------------------------------------------------------- WebSocket

  const NativeWebSocket = window.WebSocket;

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
      host.sockets.add(this);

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

      host.ready
        .then((module) => {
          if (this._closed) return;
          this._conn = module._world_offline_open();
          if (this._conn === 0) throw new Error('World refused a new connection');
          this.readyState = 1;
          this.onopen?.({ type: 'open', target: this });
          for (const queued of this._outbox) this._transmit(queued);
          this._outbox.length = 0;
        })
        .catch((error) => {
          this._fail(error);
        });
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
      const module = host.module;
      if (!module || this._conn === 0) return;
      if (bytes.length > host.scratchSize) {
        this._fail(new Error('World frame exceeds the staging buffer'));
        return;
      }
      module.HEAPU8.set(bytes, host.scratch);
      try {
        module._world_offline_send(this._conn, host.scratch, bytes.length);
      } catch (error) {
        this._fail(error);
        return;
      }
      pumpscheduled();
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
      host.sockets.delete(this);
      if (this._conn !== 0 && host.module) {
        host.module._world_offline_close(this._conn);
        this._conn = 0;
        persist();
      }
      if (withEvent || true) {
        this.onclose?.({ type: 'close', code: 1000, wasClean: true, target: this });
      }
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
      version: 1,
      ready: () => host.ready,
      diagnostic: () => {
        if (!host.module) return { running: false, error: host.error ? String(host.error) : null };
        return JSON.parse(host.module.UTF8ToString(host.module._world_offline_diagnostic()));
      },
      persist,
      sockets: () => host.sockets.size,
      // Reports the guest database the host is actually using, so persistence
      // can be checked without trusting the browser's storage bookkeeping.
      saveFile: () => {
        if (!host.module) return null;
        try {
          const files = host.module.FS.readdir('/save').filter((name) => name !== '.' && name !== '..');
          return files.map((name) => ({
            name,
            size: host.module.FS.stat('/save/' + name).size,
          }));
        } catch (error) {
          return { error: String(error) };
        }
      },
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
  host.ready.then(
    (module) => {
      startClock(module);
      status('');
      observe({ kind: 'host-ready' });
    },
    () => {},
  );
})();

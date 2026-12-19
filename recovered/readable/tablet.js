// Tablet shell: presentation only. It never touches the frozen runtime's
// network bridge, entity state or drawing. Everything here is our own layer on
// top of the original canvas, so it stays outside the game's rendering rules.
(() => {
  'use strict';
  if (window.__worldTablet) return;
  const touch = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
  if (!touch) return; // Desktop keeps the untouched shell.

  const standalone =
    window.matchMedia?.('(display-mode: fullscreen)').matches ||
    window.matchMedia?.('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  const root = document.documentElement;
  root.style.setProperty('--world-tablet', '1');

  // The frozen runtime listens for neither resize nor orientationchange, so a
  // rotation would leave the canvas at the old size. Re-dispatch resize once
  // the viewport has settled.
  const nudge = () => {
    window.dispatchEvent(new Event('resize'));
    setTimeout(() => window.dispatchEvent(new Event('resize')), 250);
  };
  window.addEventListener('orientationchange', () => setTimeout(nudge, 120));
  screen.orientation?.addEventListener?.('change', () => setTimeout(nudge, 120));

  // Block browser gestures that would eat a drag: pinch zoom, double tap zoom,
  // rubber-band scroll and the long-press context menu.
  const style = document.createElement('style');
  style.textContent = `
    html, body, #canvas, #canvasOverlay { touch-action: none; -webkit-user-select: none; user-select: none; }
    body { -webkit-tap-highlight-color: transparent; }
    #world-tablet-bar { position: fixed; z-index: 30; top: calc(env(safe-area-inset-top) + 8px); left: 50%;
      transform: translateX(-50%); display: flex; gap: 8px; align-items: center;
      padding: 6px 10px; border-radius: 999px; background: rgba(24,24,24,.82); color: #fff;
      font: 700 13px Game, system-ui, sans-serif; backdrop-filter: blur(6px); transition: opacity .25s; }
    #world-tablet-bar[data-dim="1"] { opacity: .25; }
    #world-tablet-bar button { font: inherit; color: #fff; background: #3d7d3d; border: 0;
      border-radius: 999px; padding: 5px 11px; }
    #world-tablet-bar button[data-plain="1"] { background: transparent; }
    #world-rotate { position: fixed; inset: 0; z-index: 40; display: none; flex-direction: column;
      gap: 14px; align-items: center; justify-content: center; background: #181818; color: #fff;
      font: 700 18px Game, system-ui, sans-serif; text-align: center; padding: 24px; }
    #world-rotate[data-show="1"] { display: flex; }
    #world-rotate svg { width: 92px; height: 92px; animation: world-rotate 2.4s ease-in-out infinite; }
    @keyframes world-rotate { 0%,40% { transform: rotate(0) } 60%,100% { transform: rotate(-90deg) } }
    #world-install { position: fixed; z-index: 35; left: 50%; top: 72%;
      transform: translateX(-50%); max-width: 76vw; display: none; gap: 10px; align-items: flex-start;
      padding: 12px 14px; border-radius: 12px; background: rgba(24,24,24,.94); color: #fff;
      font: 700 14px Game, system-ui, sans-serif; line-height: 1.45; box-shadow: 0 8px 28px rgba(0,0,0,.45); }
    #world-install[data-show="1"] { display: flex; }
    #world-install b { color: #8ee08e; }
    #world-install button { font: inherit; color: #fff; background: transparent; border: 0;
      font-size: 20px; line-height: 1; padding: 0 0 0 6px; }
  `;
  document.head.appendChild(style);

  // Portrait warning: the original manifest asks for landscape-primary, and a
  // 4:3 portrait tablet squeezes the view far more than the runtime expects.
  const rotate = document.createElement('div');
  rotate.id = 'world-rotate';
  rotate.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="#8ee08e" stroke-width="1.6" stroke-linecap="round">
      <rect x="6" y="2.5" width="12" height="19" rx="2.5"></rect>
      <path d="M10.5 19.5h3"></path>
    </svg>
    <div>请把平板横过来</div>
    <div style="font-size:13px;opacity:.7;font-weight:400">横屏才能看到完整的花园视野</div>`;
  document.body.appendChild(rotate);

  const syncRotate = () => {
    const portrait = window.innerHeight > window.innerWidth;
    rotate.dataset.show = portrait ? '1' : '0';
  };
  syncRotate();
  window.addEventListener('resize', syncRotate);
  window.addEventListener('orientationchange', () => setTimeout(syncRotate, 120));

  // Control bar: fullscreen for Android/desktop Chrome, and a reminder for iOS
  // where Safari can only go fullscreen through "Add to Home Screen".
  const bar = document.createElement('div');
  bar.id = 'world-tablet-bar';
  const iosSafari = /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.MSStream;
  if (!standalone && !iosSafari && document.documentElement.requestFullscreen) {
    const full = document.createElement('button');
    full.textContent = '全屏';
    full.onclick = () => {
      document.documentElement.requestFullscreen?.().catch(() => {});
      screen.orientation?.lock?.('landscape').catch(() => {});
    };
    bar.appendChild(full);
  }
  if (!standalone) {
    const hide = document.createElement('button');
    hide.dataset.plain = '1';
    hide.textContent = '收起';
    hide.onclick = () => {
      bar.dataset.dim = '1';
      setTimeout(() => (bar.style.display = 'none'), 260);
    };
    bar.appendChild(hide);
  }
  if (bar.childElementCount) {
    document.body.appendChild(bar);
    // Fade out of the way; the game's own UI owns the screen.
    setTimeout(() => {
      if (bar.style.display !== 'none') bar.dataset.dim = '1';
    }, 4000);
    bar.addEventListener('touchstart', () => (bar.dataset.dim = '0'), { passive: true });
  }

  // "Add to Home Screen" hint: the only way to get a real fullscreen, offline
  // of browser chrome, on iPad. Shown once, dismissible, remembered.
  if (!standalone && iosSafari && !localStorage.getItem('world_install_dismissed')) {
    const tip = document.createElement('div');
    tip.id = 'world-install';
    tip.innerHTML = `<div>想要全屏、没有地址栏：点 <b>分享</b> → <b>添加到主屏幕</b>，从桌面图标进入。</div>`;
    const close = document.createElement('button');
    close.textContent = '×';
    close.onclick = () => {
      localStorage.setItem('world_install_dismissed', '1');
      tip.dataset.show = '0';
    };
    tip.appendChild(close);
    document.body.appendChild(tip);
    setTimeout(() => (tip.dataset.show = '1'), 2500);
    setTimeout(() => (tip.dataset.show = '0'), 14000);
  }

  window.__worldTablet = Object.freeze({
    touch,
    standalone,
    viewport: () => ({ w: window.innerWidth, h: window.innerHeight, dpr: window.devicePixelRatio }),
  });
})();

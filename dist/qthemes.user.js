// ==UserScript==
// @name         QTHEMES
// @namespace    margonem-qthemes
// @version      1.0.7
// @description  Motywy gry i efekty postaci.
// @updateURL    https://xquesh.github.io/qaddons-dist/dist/qthemes.user.js
// @downloadURL  https://xquesh.github.io/qaddons-dist/dist/qthemes.user.js
// @match        https://*.margonem.pl/*
// @match        https://*.margonem.com/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://forum.margonem.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    const root = document.documentElement;
    let earlyStyle;
    let startupGuard;
    try {
        const saved = JSON.parse(localStorage.getItem('qthemes-settings') ?? localStorage.getItem('margonem_toolkit_settings') ?? '{}');
        if (saved.addons?.['sakura-theme']?.enabled) {
            root.classList.add('qa-sakura-theme', 'qa-sakura-starting');
            earlyStyle = document.createElement('style');
            earlyStyle.id = 'qthemes-sakura-early';
            earlyStyle.textContent = localStorage.getItem('qthemes-sakura-loading-css') || localStorage.getItem('qaddons-sakura-loading-css') ||
                '.loader-layer .loader-image{opacity:0!important}.loader-layer .inner-wrapper .inner{background:#db7199!important}';
            root.appendChild(earlyStyle);
            startupGuard = document.createElement('style');
            startupGuard.id = 'qthemes-sakura-startup';
            startupGuard.textContent = 'html.qa-sakura-starting .game-window-positioner > .interface-layer{opacity:0!important;pointer-events:none!important}';
            root.appendChild(startupGuard);
        }
    } catch { /* Loading can continue without cached styles. */ }
    const release = () => {
        root.classList.remove('qa-sakura-starting');
        startupGuard?.remove();
    };
    // A failed download must never leave the game hidden.
    const fallback = startupGuard ? setTimeout(release, 15000) : 0;
    const script = document.createElement('script');
    script.src = `https://xquesh.github.io/qaddons-dist/dist/qthemes.js?v=${Math.floor(Date.now() / 300000)}`;
    script.async = true;
    script.onload = () => { if (fallback && window.__QTHEMES__) clearTimeout(fallback); };
    script.onerror = () => {
        if (fallback) clearTimeout(fallback);
        release();
        earlyStyle?.remove();
        root.classList.remove('qa-sakura-theme');
        console.error('[QTHEMES] Nie udało się pobrać runtime.');
    };
    (document.head || document.documentElement).appendChild(script);
})();

// ==UserScript==
// @name         QTHEMES
// @namespace    margonem-qthemes
// @version      1.0.5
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
    try {
        const saved = JSON.parse(localStorage.getItem('qthemes-settings') ?? localStorage.getItem('margonem_toolkit_settings') ?? '{}');
        if (saved.addons?.['sakura-theme']?.enabled) {
            const style = document.createElement('style');
            style.id = 'qthemes-sakura-early';
            style.textContent = localStorage.getItem('qthemes-sakura-loading-css') || localStorage.getItem('qaddons-sakura-loading-css') ||
                '.loader-layer .loader-image{opacity:0!important}.loader-layer .inner-wrapper .inner{background:#db7199!important}';
            document.documentElement.appendChild(style);
        }
    } catch { /* Loading can continue without cached styles. */ }
    const script = document.createElement('script');
    script.src = `https://xquesh.github.io/qaddons-dist/dist/qthemes.js?v=${Math.floor(Date.now() / 300000)}`;
    script.async = true;
    script.onerror = () => console.error('[QTHEMES] Nie udało się pobrać runtime.');
    (document.head || document.documentElement).appendChild(script);
})();

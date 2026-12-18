// ==UserScript==
// @name         QADDONS
// @namespace    margonem-toolkit
// @version      1.0.8
// @homepageURL  https://github.com/xquesh/quesh-addons
// @updateURL    https://xquesh.github.io/qaddons-dist/dist/installer.user.js
// @downloadURL  https://xquesh.github.io/qaddons-dist/dist/installer.user.js
// @description  Loader QADDONS — pobiera obfuskowany runtime z kanału dystrybucyjnego.
// @match        https://*.margonem.pl/*
// @match        https://*.margonem.com/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://forum.margonem.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    try {
        const saved = JSON.parse(localStorage.getItem('margonem_toolkit_settings') || '{}');
        const enabled = saved.addons?.['sakura-theme']?.enabled;
        const css = enabled && (localStorage.getItem('qaddons-sakura-loading-css') ||
            '.loader-layer .loader-image{opacity:0!important}.loader-layer .inner-wrapper .inner{background:#db7199!important}');
        if (css) {
            const style = document.createElement('style');
            style.id = 'qa-sakura-early';
            style.textContent = css;
            document.documentElement.appendChild(style);
        }
    } catch { /* The game can load without cached theme styles. */ }
    const script = document.createElement('script');
    script.src =
        'https://xquesh.github.io/qaddons-dist/dist/margonem-toolkit.js';
    script.src += `?v=${Date.now()}`;
    script.async = false;

    script.onerror = () => {
        console.error('[QADDONS] Nie udało się pobrać runtime.');
    };

    (document.head || document.documentElement)
        .appendChild(script);
})();

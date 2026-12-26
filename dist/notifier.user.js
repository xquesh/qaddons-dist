// ==UserScript==
// @name         Notyfikator
// @namespace    margonem-qnotifier
// @version      1.1.0
// @description  Animowane efekty i powiadomienia o legendarnym łupie.
// @updateURL    https://xquesh.github.io/qaddons-dist/dist/notifier.user.js
// @downloadURL  https://xquesh.github.io/qaddons-dist/dist/notifier.user.js
// @match        https://*.margonem.pl/*
// @match        https://*.margonem.com/*
// @exclude      https://forum.margonem.pl/*
// @exclude      https://forum.margonem.com/*
// @grant        none
// @run-at       document-start
// ==/UserScript==

(() => {
    if (window.__MARGONEM_TOOLKIT__ || window.__QNOTIFIER__) return;
    const script = document.createElement('script');
    script.src = `https://xquesh.github.io/qaddons-dist/dist/notifier.js?v=${Date.now()}`;
    script.async = true;
    script.onerror = () => console.error('[Notyfikator] Nie udało się pobrać dodatku.');
    (document.head || document.documentElement).appendChild(script);
})();

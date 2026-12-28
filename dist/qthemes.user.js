// ==UserScript==
// @name         QTHEMES
// @namespace    margonem-qthemes
// @version      1.0.53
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
    try {
        const saved = JSON.parse(localStorage.getItem('qthemes-settings') ?? localStorage.getItem('margonem_toolkit_settings') ?? '{}');
        if (saved.addons?.['sakura-theme']?.enabled) {
            const settings = saved.addons['sakura-theme'].settings;
            const theme = ['stellar', 'manda', 'black'].includes(settings?.themeStyle) ? settings.themeStyle : 'sakura';
            root.classList.add('qa-sakura-theme');
            if (theme === 'stellar') root.classList.add('qa-stellar-theme');
            if (theme === 'manda') root.classList.add('qa-manda-theme');
            if (theme === 'black') {
                root.classList.add('qa-simple-black');
                if (settings.emberAnimation === false) root.classList.add('qa-black-static');
            }
            earlyStyle = document.createElement('style');
            earlyStyle.id = 'qthemes-sakura-early';
            // Manda's first paint uses the released asset even when old theme CSS is cached.
            if (theme === 'manda') {
                const darkness = Number(settings.backgroundDarkness ?? 25);
                const shade = Number.isFinite(darkness) ? Math.min(100, Math.max(0, darkness)) / 100 : .25;
                earlyStyle.textContent = `
html.qa-manda-theme{--qa-manda-wallpaper:linear-gradient(90deg,#09070a 12%,#09070a00 30%),#09070a url("https://xquesh.github.io/qaddons-dist/dist/qthemes-assets/manda-cavern-KHLABUPV.jpg") calc(100% + 16vw) top/cover no-repeat;background:linear-gradient(rgb(0 0 0 / ${shade}),rgb(0 0 0 / ${shade})),var(--qa-manda-wallpaper)!important;background-attachment:fixed!important;min-height:100vh}
html.qa-manda-theme body{background:transparent!important}
.qa-manda-theme .window-mode-background-layer{background:none!important}
html.qa-manda-theme .layer.loader-layer{background:var(--qa-manda-wallpaper)!important;background-attachment:fixed!important}
.qa-manda-theme :is(.loader-image,img[src*="/gui/loader/loader-image"]){display:none!important}
.qa-manda-theme .layer.loader-layer .progress-bar-and-image-wrapper{transform:translateY(-50%)!important}
.qa-manda-theme .layer.loader-layer .progress-bar{left:0;right:0;width:min(460px,70vw)!important;height:auto!important;bottom:auto!important;top:50%!important}
.qa-manda-theme .layer.loader-layer .inner-wrapper{background:#120d16!important;border:1px solid #554761!important}
.qa-manda-theme .layer.loader-layer .inner-wrapper .inner{background:#4d365a!important}
`;
            } else {
                const cachedCss = localStorage.getItem(`qthemes-${theme}-loading-css`) ||
                    (theme === 'sakura' ? localStorage.getItem('qaddons-sakura-loading-css') || '.loader-layer .inner-wrapper .inner{background:#db7199!important}' :
                        'html,.layer.loader-layer{background:#09070a!important}');
                earlyStyle.textContent = cachedCss + `
.qa-sakura-theme :is(.layer.loader-layer .loader-image,.loader-image,img[src*="/gui/loader/loader-image"]){content:normal!important;object-position:10000px 10000px!important;overflow:hidden!important;font-size:0!important;background:var(--qa-sakura-cutout,none) center/contain no-repeat!important}
.qa-stellar-theme :is(.layer.loader-layer .loader-image,.loader-image,img[src*="/gui/loader/loader-image"]){background-size:cover!important;background-position:center top!important}
.qa-simple-black :is(.layer.loader-layer .loader-image,.loader-image,img[src*="/gui/loader/loader-image"]){background:radial-gradient(ellipse at 50% 70%,#ff8b38a0,transparent 58%),var(--qa-black-embers,none)!important}
`;
            }
            root.appendChild(earlyStyle);
        }
    } catch { /* Loading can continue without cached styles. */ }
    const script = document.createElement('script');
    script.src = `https://xquesh.github.io/qaddons-dist/dist/qthemes.js?v=153-${Math.floor(Date.now() / 300000)}`;
    script.async = true;
    script.onerror = () => {
        earlyStyle?.remove();
        root.classList.remove('qa-sakura-theme', 'qa-stellar-theme', 'qa-simple-black', 'qa-black-static', 'qa-manda-theme');
        console.error('[QTHEMES] Nie udało się pobrać runtime.');
    };
    (document.head || document.documentElement).appendChild(script);
})();

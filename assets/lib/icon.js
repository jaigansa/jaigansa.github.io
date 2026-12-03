// icon.js — Lucide icon rendering
// Loads lucide from CDN and renders all [data-lucide] icons on the page.
(function () {
    var loaded = false;

    function loadLucide() {
        if (loaded || window.lucide) {
            renderIcons();
            return;
        }
        loaded = true;
        var s = document.createElement('script');
        s.src = 'https://unpkg.com/lucide@latest';
        s.onload = renderIcons;
        s.onerror = function () {
            console.warn('icon.js: failed to load lucide from CDN');
        };
        document.head.appendChild(s);
    }

    function renderIcons() {
        if (window.lucide) {
            lucide.createIcons();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadLucide);
    } else {
        loadLucide();
    }
})();

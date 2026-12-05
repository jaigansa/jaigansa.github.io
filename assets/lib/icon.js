// icon.js — Inline SVG icon renderer (no CDN dependency)
// Replaces all [data-lucide] elements with inline SVG icons

const ICON_MAP = {
    camera: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V5a3 3 0 0 0-3-3z"/><path d="M17 13v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3z"/><circle cx="10.5" cy="10.5" r="2.5"/></svg>',
    'graduation-cap': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V4a1 1 0 0 0-1-1h-9a1 1 0 0 0-1 1v8l-4 2-.32-.16c-.42-.21-.87-.33-1.34-.25l-3.32.56c-.48.08-.93.3-1.31.62-.21.17-.4.39-.54.63l-2 3.43c-.12.2-.23.45-.32.69l-.15.38c-.04.1-.07.2-.08.31l-.01.17-.01.15c-.01.12-.01.24-.01.36 0 .11.01.21.02.32l.01.15.01.13c.01.15.05.3.12.44l.02.06.07.14c.05.1.12.2.19.29l.14.17.22.25c.05.06.12.12.18.17l.13.11c.09.07.2.13.3.18l.18.09c.14.07.28.13.43.18l.24.09c.11.04.21.09.32.12l.19.05c.17.04.35.06.53.06h.02c.31 0 .6-.04.88-.13l.14-.05.28-.09c.1-.03.2-.07.29-.11l.17-.08.3-.13c.08-.04.15-.09.22-.14l.19-.13c.07-.05.13-.11.19-.17l.2-.18c.05-.04.11-.09.15-.14l.17-.17c.04-.04.09-.08.13-.12l.16-.15c.04-.04.08-.08.11-.13l.14-.16c.03-.04.06-.09.08-.14l.03-.08L8 11.58V4a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1z"/><path d="M10 8v4l3-3z"/></svg>',
    'share-2': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 16v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2z"/><path d="M7 2l14 6-7 8-7-6z"/></svg>',
    'arrow-left': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>',
    x: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>',
    user: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>',
    'camera-off': '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M17 13v3a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1v-3z"/><path d="M21 13v-7a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3z"/><circle cx="10.5" cy="10.5" r="2.5"/></svg>',
};

function renderIcons(el = document) {
    el.querySelectorAll('[data-lucide]').forEach((node) => {
        const name = node.getAttribute('data-lucide');
        const svg = ICON_MAP[name];
        if (!svg) return;
        const wrapper = document.createElement('span');
        wrapper.className = 'lucide-icon';
        wrapper.innerHTML = svg;
        const svgEl = wrapper.firstElementChild;
        svgEl.setAttribute('aria-hidden', 'true');
        node.replaceWith(svgEl);
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => renderIcons());
} else {
    renderIcons();
}

// theme.js — theme toggle, palette picker and scroll-reveal animations.
// The palette data and the initial theme live in palettes.js (loaded in <head>).
document.addEventListener('DOMContentLoaded', function () {
    const root = document.documentElement;
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const paletteToggle = document.getElementById('paletteToggle');
    const palettePanel = document.getElementById('palettePanel');
    const paletteSwatches = document.getElementById('paletteSwatches');
    const palettes = window.SITE_PALETTES || [];

    function safeSet(key, value) {
        try { localStorage.setItem(key, value); } catch (e) {}
    }

    function safeGet(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function initReveal() {
        const revealEls = document.querySelectorAll('.reveal');

        document.querySelectorAll('.reveal-stagger').forEach(group => {
            group.querySelectorAll('.reveal').forEach((el, idx) => {
                el.style.setProperty('--i', idx);
            });
        });

        if (revealEls.length === 0) return;

        if (!('IntersectionObserver' in window)) {
            revealEls.forEach(el => el.classList.add('is-visible'));
            return;
        }

        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -10% 0px' });

        revealEls.forEach(el => io.observe(el));
    }

    function updateThemeIcon() {
        if (!themeIcon) return;
        const isDark = root.classList.contains('dark-theme');
        themeIcon.classList.toggle('fa-moon', !isDark);
        themeIcon.classList.toggle('fa-sun', isDark);
        if (themeToggle) {
            themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        }
    }

    function setTheme(isDark) {
        root.classList.toggle('dark-theme', isDark);
        safeSet('theme', isDark ? 'dark' : 'light');
        window.applySiteTheme();
        updateThemeIcon();
    }

    function openPalettePanel(open) {
        if (!palettePanel) return;
        palettePanel.classList.toggle('open', open);
        if (paletteToggle) paletteToggle.setAttribute('aria-expanded', String(open));
    }

    function renderSwatches() {
        if (!paletteSwatches) return;
        const activeId = safeGet('palette') || 'green';
        paletteSwatches.innerHTML = '';

        palettes.forEach(p => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'palette-swatch' + (p.id === activeId ? ' active' : '');
            btn.title = p.label;
            btn.setAttribute('aria-label', p.label + ' palette');
            btn.setAttribute('aria-pressed', String(p.id === activeId));
            btn.style.background = p.light.bg;

            btn.addEventListener('click', function () {
                safeSet('palette', p.id);
                renderSwatches();
                window.applySiteTheme();
            });

            paletteSwatches.appendChild(btn);
        });
    }

    initReveal();
    renderSwatches();
    updateThemeIcon();

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            setTheme(!root.classList.contains('dark-theme'));
        });
    }

    if (paletteToggle && palettePanel) {
        paletteToggle.addEventListener('click', function (e) {
            e.stopPropagation();
            openPalettePanel(!palettePanel.classList.contains('open'));
        });
    }

    document.addEventListener('click', function (e) {
        if (!palettePanel || !paletteToggle) return;
        const clickedInside = palettePanel.contains(e.target) || paletteToggle.contains(e.target);
        if (!clickedInside) openPalettePanel(false);
    });

    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') openPalettePanel(false);
    });
});

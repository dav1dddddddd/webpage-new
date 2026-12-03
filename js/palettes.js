// palettes.js — loaded in <head> (not deferred) so the saved theme + palette
// are applied before the page paints. This prevents the light-mode "flash".
(function () {
    window.SITE_PALETTES = [
        {
            id: 'green',
            label: 'Green',
            light: {
                bg: '#c8e6c9',
                text: '#1b5e20',
                mutedText: 'rgba(27, 94, 32, 0.75)',
                accent: '#44c24c',
                toggleBg: '#1b5e20',
                toggleFg: '#c8e6c9',
                border: '#1b5e20',
                shadow: 'rgba(27, 94, 32, 0.35)'
            },
            dark: {
                bg: '#132a13',
                text: '#c5e1c5',
                mutedText: 'rgba(197, 225, 197, 0.78)',
                accent: '#44c24c',
                toggleBg: '#5a9f5a',
                toggleFg: '#132a13',
                border: '#a8d8a8',
                shadow: 'rgba(197, 225, 197, 0.25)'
            }
        },
        {
            id: 'ocean',
            label: 'Ocean',
            light: {
                bg: '#d8f3ff',
                text: '#0a3d62',
                mutedText: 'rgba(10, 61, 98, 0.72)',
                accent: '#2e86de',
                toggleBg: '#0a3d62',
                toggleFg: '#d8f3ff',
                border: '#0a3d62',
                shadow: 'rgba(10, 61, 98, 0.30)'
            },
            dark: {
                bg: '#071e2f',
                text: '#d6ecff',
                mutedText: 'rgba(214, 236, 255, 0.78)',
                accent: '#5dade2',
                toggleBg: '#5dade2',
                toggleFg: '#071e2f',
                border: '#a9d6ff',
                shadow: 'rgba(214, 236, 255, 0.22)'
            }
        },
        {
            id: 'grape',
            label: 'Grape',
            light: {
                bg: '#f3e8ff',
                text: '#4a148c',
                mutedText: 'rgba(74, 20, 140, 0.70)',
                accent: '#8e24aa',
                toggleBg: '#4a148c',
                toggleFg: '#f3e8ff',
                border: '#4a148c',
                shadow: 'rgba(74, 20, 140, 0.28)'
            },
            dark: {
                bg: '#1b0b2e',
                text: '#f1d9ff',
                mutedText: 'rgba(241, 217, 255, 0.78)',
                accent: '#ce93d8',
                toggleBg: '#ce93d8',
                toggleFg: '#1b0b2e',
                border: '#e1b7ff',
                shadow: 'rgba(241, 217, 255, 0.20)'
            }
        },
        {
            id: 'sunset',
            label: 'Sunset',
            light: {
                bg: '#fff0e5',
                text: '#7a2e2e',
                mutedText: 'rgba(122, 46, 46, 0.72)',
                accent: '#ff6b35',
                toggleBg: '#7a2e2e',
                toggleFg: '#fff0e5',
                border: '#7a2e2e',
                shadow: 'rgba(122, 46, 46, 0.26)'
            },
            dark: {
                bg: '#2a0f13',
                text: '#ffe2d6',
                mutedText: 'rgba(255, 226, 214, 0.78)',
                accent: '#ff9f80',
                toggleBg: '#ff9f80',
                toggleFg: '#2a0f13',
                border: '#ffd0bd',
                shadow: 'rgba(255, 226, 214, 0.18)'
            }
        },
        {
            id: 'mono',
            label: 'Mono',
            light: {
              bg: '#f5f5f5',
              text: '#1a1a1a',
              mutedText: 'rgba(26, 26, 26, 0.65)',
              accent: '#6e6e6e',
              toggleBg: '#1a1a1a',
              toggleFg: '#f5f5f5',
              border: '#1a1a1a',
              shadow: 'rgba(0, 0, 0, 0.15)'
            },
            dark: {
              bg: '#121212',
              text: '#eaeaea',
              mutedText: 'rgba(234, 234, 234, 0.70)',
              accent: '#9a9a9a',
              toggleBg: '#eaeaea',
              toggleFg: '#121212',
              border: '#dcdcdc',
              shadow: 'rgba(255, 255, 255, 0.08)'
            }
          },
          {
            id: 'yellow',
            label: 'Yellow',
            light: {
              bg: '#fff8dc',                 
              text: '#7a5c00',              
              mutedText: 'rgba(122, 92, 0, 0.65)',
              accent: '#f4b400',             
              toggleBg: '#7a5c00',
              toggleFg: '#fff8dc',
              border: '#e6c65c',
              shadow: 'rgba(244, 180, 0, 0.25)'
            },
            dark: {
              bg: '#2b2400',                
              text: '#ffe48a',               
              mutedText: 'rgba(255, 228, 138, 0.75)',
              accent: '#ffd54f',
              toggleBg: '#ffe48a',
              toggleFg: '#2b2400',
              border: '#ffdf70',
              shadow: 'rgba(255, 213, 79, 0.18)'
            }
          },
          {
            id: 'pink',
            label: 'Pink',
            light: {
              bg: '#ffeef5',                
              text: '#7a2e4f',               
              mutedText: 'rgba(122, 46, 79, 0.65)',
              accent: '#e75480',             
              toggleBg: '#7a2e4f',
              toggleFg: '#ffeef5',
              border: '#f3a8c2',
              shadow: 'rgba(231, 84, 128, 0.22)'
            },
            dark: {
              bg: '#2a0f1c',                  
              text: '#ffc7de',                
              mutedText: 'rgba(255, 199, 222, 0.75)',
              accent: '#ff6fa8',
              toggleBg: '#ffc7de',
              toggleFg: '#2a0f1c',
              border: '#ff9fc7',
              shadow: 'rgba(255, 111, 168, 0.18)'
            }
          },
          {
            id: 'petrol',
            label: 'Petrol',
            light: {
              bg: '#e6f4f4',               
              text: '#0f3d3e',               
              mutedText: 'rgba(15, 61, 62, 0.65)',
              accent: '#008b8b',             
              toggleBg: '#0f3d3e',
              toggleFg: '#e6f4f4',
              border: '#7fbcbc',
              shadow: 'rgba(0, 139, 139, 0.25)'
            },
            dark: {
              bg: '#081f1f',                
              text: '#b9f3f3',                
              mutedText: 'rgba(185, 243, 243, 0.75)',
              accent: '#00c2c2',
              toggleBg: '#b9f3f3',
              toggleFg: '#081f1f',
              border: '#4fd1d1',
              shadow: 'rgba(0, 194, 194, 0.18)'
            }
          }
    ];

    function get(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    window.applySiteTheme = function () {
        var root = document.documentElement;
        var isDark = root.classList.contains('dark-theme');
        var id = get('palette') || 'green';
        var palette = window.SITE_PALETTES.find(function (p) { return p.id === id; }) || window.SITE_PALETTES[0];
        var v = isDark ? palette.dark : palette.light;
        root.style.setProperty('--bg', v.bg);
        root.style.setProperty('--text', v.text);
        root.style.setProperty('--muted-text', v.mutedText);
        root.style.setProperty('--accent', v.accent);
        root.style.setProperty('--toggle-bg', v.toggleBg);
        root.style.setProperty('--toggle-fg', v.toggleFg);
        root.style.setProperty('--border', v.border);
        root.style.setProperty('--shadow', v.shadow);
    };

    if (get('theme') === 'dark') document.documentElement.classList.add('dark-theme');
    window.applySiteTheme();
})();

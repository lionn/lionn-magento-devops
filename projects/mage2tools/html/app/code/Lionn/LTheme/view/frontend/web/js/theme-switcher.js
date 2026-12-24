(function () {
    'use strict';

    var STORAGE_KEY = 'lionn-theme';
    var THEME_LIGHT = 'light';
    var THEME_DARK  = 'dark';

    function getStoredTheme() {
        try {
            return window.localStorage.getItem(STORAGE_KEY);
        } catch (e) {
            return null;
        }
    }

    function setStoredTheme(theme) {
        try {
            window.localStorage.setItem(STORAGE_KEY, theme);
        } catch (e) {}
    }

    function systemPrefersDark() {
        return window.matchMedia
            && window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    function resolveInitialTheme() {
        var stored = getStoredTheme();
        if (stored === THEME_LIGHT || stored === THEME_DARK) {
            return stored;
        }
        return systemPrefersDark() ? THEME_DARK : THEME_LIGHT;
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        var btn = document.querySelector('[data-lionn-theme-toggle]');
        if (btn) {
            btn.setAttribute('aria-pressed', theme === THEME_DARK ? 'true' : 'false');
        }
    }

    function handleClick(e) {
        var btn = e.target.closest('[data-lionn-theme-toggle]');
        if (!btn) {
            return;
        }
        e.preventDefault();

        var current = document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
        var next = current === THEME_DARK ? THEME_LIGHT : THEME_DARK;

        applyTheme(next);
        setStoredTheme(next);
    }

    function init() {
        // aplica o tema atual (o theme-init.js já aplicou, mas garante)
        applyTheme(resolveInitialTheme());

        // respeita mudança de preferência do sistema (se usuário não escolheu)
        if (window.matchMedia) {
            var mq = window.matchMedia('(prefers-color-scheme: dark)');
            mq.addEventListener('change', function (e) {
                if (!getStoredTheme()) {
                    applyTheme(e.matches ? THEME_DARK : THEME_LIGHT);
                }
            });
        }

        // listener de clique (delegação de evento)
        document.addEventListener('click', handleClick);
    }

    // Espera o DOM estar pronto pra registrar o listener
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
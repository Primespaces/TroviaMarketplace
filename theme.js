
/* =========================================================
   TROVIA — SHARED THEME MANAGER
   Version: 1.0
   Features:
   - Light and dark mode
   - Persistent theme preference
   - Automatic first-visit light mode
   - Theme toggle creation
   - Browser theme-colour updates
   - Cross-tab theme synchronisation
   ========================================================= */

(() => {
    "use strict";

    const STORAGE_KEY = "trovia_theme";
    const DEFAULT_THEME = "light";

    const THEMES = {
        light: {
            color: "#FFFFFF",
            label: "Switch to dark mode",
            icon: "☾"
        },
        dark: {
            color: "#151719",
            label: "Switch to light mode",
            icon: "☀"
        }
    };

    let currentTheme = DEFAULT_THEME;

    function getSavedTheme() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);

            if (saved === "light" || saved === "dark") {
                return saved;
            }
        } catch (error) {
            console.warn("TROVIA: Could not read saved theme.", error);
        }

        return DEFAULT_THEME;
    }

    function saveTheme(theme) {
        try {
            localStorage.setItem(STORAGE_KEY, theme);
        } catch (error) {
            console.warn("TROVIA: Could not save theme preference.", error);
        }
    }

    function updateThemeColor(theme) {
        let meta = document.querySelector('meta[name="theme-color"]');

        if (!meta) {
            meta = document.createElement("meta");
            meta.name = "theme-color";
            document.head.appendChild(meta);
        }

        meta.content = THEMES[theme].color;
    }

    function updateThemeControls(theme) {
        const config = THEMES[theme];

        document.querySelectorAll("[data-theme-toggle]").forEach(button => {
            button.setAttribute("aria-label", config.label);
            button.setAttribute("title", config.label);
            button.setAttribute("aria-pressed", String(theme === "dark"));

            const icon = button.querySelector("[data-theme-icon]");

            if (icon) {
                icon.textContent = config.icon;
            } else {
                button.textContent = config.icon;
            }
        });
    }

    function applyTheme(theme, shouldSave = false) {
        if (theme !== "light" && theme !== "dark") {
            theme = DEFAULT_THEME;
        }

        currentTheme = theme;

        document.documentElement.setAttribute("data-theme", theme);
        document.documentElement.style.colorScheme = theme;

        updateThemeColor(theme);
        updateThemeControls(theme);

        if (shouldSave) {
            saveTheme(theme);
        }

        window.dispatchEvent(
            new CustomEvent("trovia:themechange", {
                detail: { theme }
            })
        );
    }

    function toggleTheme() {
        const nextTheme = currentTheme === "light" ? "dark" : "light";
        applyTheme(nextTheme, true);
    }

    function createThemeToggle() {
        const buttons = document.querySelectorAll("[data-theme-toggle]");

        buttons.forEach(button => {
            if (button.dataset.themeInitialized === "true") return;

            button.dataset.themeInitialized = "true";

            button.addEventListener("click", toggleTheme);
        });

        updateThemeControls(currentTheme);
    }

    function createToggleButton(options = {}) {
        const button = document.createElement("button");

        button.type = "button";
        button.setAttribute("data-theme-toggle", "");
        button.setAttribute("aria-label", "Switch theme");

        const icon = document.createElement("span");
        icon.setAttribute("data-theme-icon", "");
        icon.setAttribute("aria-hidden", "true");

        button.appendChild(icon);

        button.style.cssText = `
            display:inline-flex;
            align-items:center;
            justify-content:center;
            gap:8px;
            width:${options.width || "42px"};
            height:${options.height || "42px"};
            padding:0;
            border:1px solid var(--theme-border, #ECE8E3);
            border-radius:50%;
            background:var(--theme-surface, #FFFFFF);
            color:var(--theme-heading, #292B29);
            cursor:pointer;
            font-size:20px;
            line-height:1;
            flex-shrink:0;
        `;

        return button;
    }

    function initialize() {
        applyTheme(getSavedTheme());

        createThemeToggle();

        /*
         * Listen for theme controls added later by other scripts.
         */
        const observer = new MutationObserver(() => {
            createThemeToggle();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        /*
         * Synchronise theme changes across browser tabs.
         */
        window.addEventListener("storage", event => {
            if (event.key !== STORAGE_KEY) return;

            const newTheme =
                event.newValue === "dark" ? "dark" : "light";

            applyTheme(newTheme);
        });

        /*
         * Public API for other TROVIA scripts.
         */
        window.TROVIA_THEME = {
            getTheme: () => currentTheme,

            setTheme: theme => {
                if (theme === "light" || theme === "dark") {
                    applyTheme(theme, true);
                }
            },

            toggleTheme,

            createToggleButton,

            refresh: () => {
                createThemeToggle();
                updateThemeControls(currentTheme);
            }
        };

        console.log("TROVIA Theme Manager initialized:", currentTheme);
    }

    /*
     * Apply the saved theme as early as possible to reduce
     * the flash of the wrong theme during page loading.
     */
    applyTheme(getSavedTheme());

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initialize);
    } else {
        initialize();
    }

})();

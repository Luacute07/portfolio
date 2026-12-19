(() => {
    const key = 'lua-portfolio-theme';
    const preference = matchMedia('(prefers-color-scheme: dark)');
    let saved;
    try {
        saved = localStorage.getItem(key);
    } catch {
        // The switch still works when browser storage is unavailable.
    }
    const preferredTheme = () => preference.matches ? 'dark' : 'light';

    function apply(theme) {
        document.documentElement.dataset.theme = theme;
        const button = document.getElementById('theme');
        if (button) {
            const dark = theme === 'dark';
            button.setAttribute('aria-pressed', String(dark));
        }
    }

    apply(['dark', 'light'].includes(saved) ? saved : preferredTheme());
    document.addEventListener('DOMContentLoaded', () => {
        const button = document.getElementById('theme');
        apply(document.documentElement.dataset.theme);
        button.hidden = false;
        button.addEventListener('click', () => {
            saved = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
            apply(saved);
            try {
                localStorage.setItem(key, saved);
            } catch {
                // Persist the choice when local storage is available.
            }
        });
        preference.addEventListener('change', () => {
            if (!['dark', 'light'].includes(saved)) apply(preferredTheme());
        });
    });
})();

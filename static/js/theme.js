/* Light/dark button. The choice is stored under the same name the blog uses,
   so both sites follow it.
   Without a choice, the device setting decides. */
(() => {
    const sheet = document.getElementById('dark-theme');
    const device = window.matchMedia('(prefers-color-scheme: dark)');
    const saved = () => {
        try { return localStorage.getItem('theme'); } catch { return null; }
    };
    const isDark = () => (saved() ? saved() === 'dark' : device.matches);

    function apply() {
        const dark = isDark();
        sheet.media = dark ? 'all' : 'not all';
        document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
        document.querySelectorAll('.theme-button').forEach((button) => {
            button.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
            button.innerHTML = `<i class="bi ${dark ? 'bi-sun-fill' : 'bi-moon-fill'}" aria-hidden="true"></i>`;
        });
    }
    apply();
    device.addEventListener('change', apply);
    window.addEventListener('pageshow', apply);   // coming back from the blog
    window.addEventListener('storage', apply);    // changed in another tab
    document.addEventListener('DOMContentLoaded', () => {
        const brand = document.querySelector('#mainNav .navbar-brand');
        if (!brand) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-button';
        button.addEventListener('click', () => {
            try { localStorage.setItem('theme', isDark() ? 'light' : 'dark'); } catch { return; }
            apply();
        });
        brand.after(button);
        apply();
    });
})();

const THEME_KEY = 'legal-platform-theme';

export const themeService = {
    getSavedTheme: () => localStorage.getItem(THEME_KEY),
    saveTheme: (theme) => localStorage.setItem(THEME_KEY, theme),
    getSystemPreference: () => window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    
    applyTheme: (theme) => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }
};

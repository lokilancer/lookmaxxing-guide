const THEME_KEY = 'lookmaxxing-guide-theme';

export function initTheme() {
  const root = document.documentElement;
  const button = document.querySelector('#theme-toggle');
  if (!button) return;
  let theme = 'dark';
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch (error) {
    console.error('Could not read saved theme.', error);
  }
  const apply = () => {
    root.dataset.theme = theme;
    button.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#10110f' : '#f3f2ec');
  };
  button.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    apply();
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      console.error('Could not save theme.', error);
    }
  });
  apply();
}

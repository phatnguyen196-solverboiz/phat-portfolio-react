import { useState } from 'react';

const storageKey = 'phat-portfolio-theme';

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  );

  function toggleTheme() {
    const nextTheme = dark ? 'light' : 'dark';

    document.documentElement.dataset.theme = nextTheme;
    setDark(nextTheme === 'dark');

    try {
      localStorage.setItem(storageKey, nextTheme);
    } catch {
      // Keep the active theme when storage is unavailable.
    }
  }

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-pressed={dark}
      aria-label="Giao diện tối"
      onClick={toggleTheme}
      title={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
    >
      <span aria-hidden="true">{dark ? '☀' : '☾'}</span>
    </button>
  );
}

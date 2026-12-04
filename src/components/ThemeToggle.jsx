import { useEffect, useState } from 'react';
import { MoonIcon, SunIcon } from './Icons.jsx';

const storageKey = 'phat-portfolio-theme';

export default function ThemeToggle() {
  const [dark, setDark] = useState(
    () => document.documentElement.dataset.theme === 'dark',
  );

  useEffect(() => {
    function syncTheme(event) {
      setDark(event.detail === 'dark');
    }
    window.addEventListener('portfolio-theme-change', syncTheme);
    return () => window.removeEventListener('portfolio-theme-change', syncTheme);
  }, []);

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
      aria-label={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
      onClick={toggleTheme}
      title={dark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
    >
      {dark ? <SunIcon size={18} /> : <MoonIcon size={18} />}
    </button>
  );
}

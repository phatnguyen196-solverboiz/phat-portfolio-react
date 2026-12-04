import { useEffect, useState } from 'react';
import { CommandIcon } from './Icons.jsx';
import ThemeToggle from './ThemeToggle.jsx';

const navLinks = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'lab', label: 'Mô phỏng' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Liên hệ' },
];

export default function SiteHeader({ onOpenCommand }) {
  const [activeId, setActiveId] = useState('');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)));
    }

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="site-header">
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="shell nav-inner">
        <a className="site-brand" href="#home">
          <span className="brand-dot" aria-hidden="true" />
          Nguyễn Trọng Phát
        </a>
        <nav className="site-nav" aria-label="Điều hướng chính">
          {navLinks.map(({ id, label }) => {
            const isActive = activeId === id;
            return (
              <a
                key={id}
                href={`#${id}`}
                className={isActive ? 'is-active' : undefined}
                aria-current={isActive ? 'location' : undefined}
              >
                {label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <button
            type="button"
            className="cmd-trigger"
            onClick={onOpenCommand}
            aria-label="Mở bảng lệnh nhanh (Ctrl+K)"
            title="Bảng lệnh nhanh (Ctrl+K)"
          >
            <CommandIcon size={14} />
            <span>K</span>
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}

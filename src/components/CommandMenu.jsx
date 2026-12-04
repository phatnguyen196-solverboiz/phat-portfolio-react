import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  GithubIcon,
  GraduationCapIcon,
  LinkedinIcon,
  MoonIcon,
  PrinterIcon,
  SearchIcon,
  SparklesIcon,
} from './Icons.jsx';
import { profile, projects } from '../data/content.js';

function normalizeText(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();
}

export default function CommandMenu({ open, onClose, onOpenProject, onToggleTheme }) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const scrollToSection = (id) => {
      onClose();
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    const navItems = [
      {
        id: 'nav-about',
        group: 'Navigation',
        label: 'About & Resume (HCMUS)',
        hint: '#about',
        keywords: 'about cv resume hcmus skills credentials toeic gpa',
        icon: GraduationCapIcon,
        run: () => scrollToSection('about'),
      },
      {
        id: 'nav-projects',
        group: 'Navigation',
        label: 'Projects Catalog',
        hint: '#projects',
        keywords: 'projects catalog work',
        icon: CodeIcon,
        run: () => scrollToSection('projects'),
      },
      {
        id: 'nav-lab',
        group: 'Navigation',
        label: 'Simple Pendulum Lab',
        hint: '#lab',
        keywords: 'physics simulation lab pendulum',
        icon: SparklesIcon,
        run: () => scrollToSection('lab'),
      },
      {
        id: 'nav-github',
        group: 'Navigation',
        label: 'GitHub Repositories',
        hint: '#github',
        keywords: 'github repos open source',
        icon: GithubIcon,
        run: () => scrollToSection('github'),
      },
      {
        id: 'nav-contact',
        group: 'Navigation',
        label: 'Contact & GMT+7 Clock',
        hint: '#contact',
        keywords: 'contact email phone clock',
        icon: ExternalLinkIcon,
        run: () => scrollToSection('contact'),
      },
      {
        id: 'nav-top',
        group: 'Navigation',
        label: 'Back to Top',
        hint: '↑',
        keywords: 'top scroll home',
        icon: ArrowUpIcon,
        run: () => {
          onClose();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      },
    ];

    const projectItems = projects.map((project) => ({
      id: `project-${project.slug}`,
      group: 'Featured Projects',
      label: project.title,
      hint: project.category,
      keywords: `${project.title} ${project.category} ${project.description} ${project.tags.join(' ')}`,
      icon: CodeIcon,
      run: () => {
        onClose();
        onOpenProject(project);
      },
    }));

    const actionItems = [
      {
        id: 'act-download-cv',
        group: 'Quick Actions',
        label: 'Download AI Engineer CV (PDF)',
        hint: 'PDF',
        keywords: 'download cv ai engineer pdf resume',
        icon: DownloadIcon,
        run: () => {
          onClose();
          const link = document.createElement('a');
          link.href = profile.cvUrl;
          link.download = profile.cvFileName;
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      },
      {
        id: 'act-copy-email',
        group: 'Quick Actions',
        label: copiedEmail ? 'Email Copied!' : `Copy Email (${profile.email})`,
        hint: 'Copy',
        keywords: 'copy email mail phatnguyen1962005',
        icon: copiedEmail ? CheckIcon : CopyIcon,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email);
            setCopiedEmail(true);
            setTimeout(() => {
              setCopiedEmail(false);
              onClose();
            }, 700);
          } catch {
            onClose();
          }
        },
      },
      {
        id: 'act-theme',
        group: 'Quick Actions',
        label: 'Toggle Light / Dark Theme',
        hint: 'Theme',
        keywords: 'theme dark light toggle mode',
        icon: MoonIcon,
        run: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-print',
        group: 'Quick Actions',
        label: 'Print / Export CV (PDF)',
        hint: 'Ctrl+P',
        keywords: 'print pdf cv resume',
        icon: PrinterIcon,
        run: () => {
          onClose();
          setTimeout(() => window.print(), 80);
        },
      },
      {
        id: 'act-github',
        group: 'Profiles',
        label: `Open GitHub (@${profile.username})`,
        hint: '↗',
        keywords: 'github profile repo',
        icon: GithubIcon,
        run: () => {
          onClose();
          window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'act-linkedin',
        group: 'Profiles',
        label: 'Open LinkedIn (Nguyen Trong Phat)',
        hint: '↗',
        keywords: 'linkedin profile social',
        icon: LinkedinIcon,
        run: () => {
          onClose();
          window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
        },
      },
    ];

    return [...navItems, ...projectItems, ...actionItems];
  }, [copiedEmail, onClose, onOpenProject, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    if (!q) return items;
    const words = q.split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      const hay = normalizeText(`${item.label} ${item.hint} ${item.keywords}`);
      return words.every((word) => hay.includes(word));
    });
  }, [items, query]);

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, index) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: index });
    });
    return [...map.entries()];
  }, [filtered]);

  useEffect(() => {
    if (!open) {
      setQuery('');
      setActiveIndex(0);
      return undefined;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 20);
    return () => {
      document.body.style.overflow = prevOverflow;
      clearTimeout(focusTimer);
    };
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!open) return null;

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      return;
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0));
      return;
    }
    if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault();
      filtered[activeIndex].run();
    }
  }

  return (
    <div
      className="cmd-overlay"
      onClick={onClose}
      onKeyDown={handleKeyDown}
      role="presentation"
    >
      <div
        className="cmd-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="cmd-input-wrap">
          <SearchIcon size={17} />
          <input
            ref={inputRef}
            type="text"
            className="cmd-input"
            placeholder="Search sections, projects, or actions (e.g. ESP32, Email, CV)..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            aria-label="Search command palette"
          />
          <kbd className="cmd-kbd">ESC</kbd>
        </div>

        <div className="cmd-list" role="listbox" aria-label="Command results">
          {grouped.length === 0 ? (
            <p className="cmd-empty">No matching commands found.</p>
          ) : (
            grouped.map(([groupName, groupItems]) => (
              <div className="cmd-group" key={groupName}>
                <div className="cmd-group-label">{groupName}</div>
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  const isSelected = item.flatIndex === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      className={`cmd-item ${isSelected ? 'is-selected' : ''}`}
                      onMouseEnter={() => setActiveIndex(item.flatIndex)}
                      onClick={item.run}
                    >
                      <span className="cmd-item-left">
                        <Icon size={16} />
                        <span>{item.label}</span>
                      </span>
                      <span className="cmd-item-hint">{item.hint}</span>
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

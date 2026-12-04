import { useCallback, useEffect, useRef, useState } from 'react';
import CommandMenu from './components/CommandMenu.jsx';
import ContactSection from './components/ContactSection.jsx';
import GitHubRepos from './components/GitHubRepos.jsx';
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ChartIcon,
  CheckIcon,
  CloseIcon,
  CodeIcon,
  CopyIcon,
  CpuIcon,
  DownloadIcon,
  GithubIcon,
  GraduationCapIcon,
  PrinterIcon,
  SearchIcon,
  SparklesIcon,
} from './components/Icons.jsx';
import PhysicsLab from './components/PhysicsLab.jsx';
import ProjectDialog from './components/ProjectDialog.jsx';
import ProjectList from './components/ProjectList.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import TagFilter from './components/TagFilter.jsx';
import { cvRows, journey, profile, projects, skills, tagLabels } from './data/content.js';
import { toggleSavedProject, useSavedProjects } from './hooks/useSavedProjects.js';

const tags = [...new Set(projects.flatMap((project) => project.tags))];
const featuredFirst = [...projects].sort((a, b) => Number(b.featured) - Number(a.featured));

const skillIcons = {
  code: CodeIcon,
  chart: ChartIcon,
  cpu: CpuIcon,
};

function readFilters() {
  const params = new URLSearchParams(window.location.search);
  const tag = params.get('tag');
  return {
    tag: tags.includes(tag) ? tag : 'all',
    query: params.get('q')?.trim().slice(0, 100) ?? '',
  };
}

function readProject() {
  const slug = new URLSearchParams(window.location.search).get('project');
  return projects.find((project) => project.slug === slug) ?? null;
}

function projectFilterUrl({ tag, query = '' }) {
  const url = new URL(window.location.href);
  url.searchParams.delete('project');
  if (tag === 'all') url.searchParams.delete('tag');
  else url.searchParams.set('tag', tag);
  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');
  url.hash = 'projects';
  return url;
}

function normalizeSearch(value) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd').trim();
}

function matchProjects({ tag, query }) {
  const words = normalizeSearch(query).split(/\s+/).filter(Boolean);
  return featuredFirst.filter((project) => {
    if (tag !== 'all' && !project.tags.includes(tag)) return false;
    const text = normalizeSearch([
      project.title,
      project.description,
      project.category,
      ...project.tags.flatMap((item) => [item, tagLabels[item] ?? item]),
    ].join(' '));
    return words.every((word) => text.includes(word));
  });
}

function Hero() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const nameParts = profile.name.split(' ');
  const lastWord = nameParts.pop();
  const leadWords = nameParts.join(' ');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  }

  return (
    <section className="hero shell" id="home" aria-labelledby="home-heading">
      <div className="hero-content">
        <p className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          {profile.status}
        </p>
        <p className="hero-eyebrow">{profile.eyebrow}</p>
        <h1 id="home-heading">
          {leadWords} <span>{lastWord}</span>
        </h1>
        <p className="hero-role">{profile.headline}</p>
        <p className="hero-intro">{profile.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            View Projects
            <ArrowRightIcon size={16} />
          </a>
          <a
            className="button button-secondary"
            href={profile.cvUrl}
            download={profile.cvFileName}
          >
            <DownloadIcon size={16} />
            Download AI Engineer CV
          </a>
          <a
            className="button button-secondary"
            href={profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GithubIcon size={17} />
            GitHub
          </a>
          <button className="button button-secondary no-print" type="button" onClick={copyEmail}>
            {copiedEmail ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
            {copiedEmail ? 'Email Copied' : 'Copy Email'}
          </button>
        </div>
        <dl className="hero-highlights">
          {profile.highlights.map(({ value, label }) => (
            <div className="highlight-item" key={label}>
              <dt>{value}</dt>
              <dd>{label}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="hero-visual">
        <div className="hero-glow" aria-hidden="true" />
        <div className="hero-media">
          <img
            src="/images/hero.webp"
            alt="Developer workspace with laptop and physics notebook"
            width="1000"
            height="1000"
            fetchPriority="high"
          />
        </div>
        <div className="hero-floating-badge">
          <SparklesIcon size={15} />
          <span>AI · Data · ESP32 · Web</span>
        </div>
      </div>
    </section>
  );
}

function About({ onFilter }) {
  return (
    <section className="section shell" aria-labelledby="about-heading" id="about">
      <div className="section-heading section-heading-row">
        <div>
          <span className="section-eyebrow">Overview & Resume</span>
          <h2 id="about-heading">About & Skills</h2>
          <p>{profile.bio}</p>
        </div>
        <div className="hero-actions no-print" style={{ marginTop: 0 }}>
          <a
            className="button button-primary"
            href={profile.cvUrl}
            download={profile.cvFileName}
          >
            <DownloadIcon size={16} />
            Download AI Engineer CV
          </a>
          <button
            type="button"
            className="button button-secondary"
            onClick={() => window.print()}
          >
            <PrinterIcon size={16} />
            Print / Export CV (PDF)
          </button>
        </div>
      </div>

      <div className="cv-summary-card">
        <div className="cv-summary-head">
          <span className="skill-icon" aria-hidden="true">
            <GraduationCapIcon size={20} />
          </span>
          <div>
            <h3>Academic Profile & Credentials</h3>
            <p>{profile.university} · Cohort {profile.cohort}</p>
          </div>
        </div>
        <dl className="cv-grid">
          {cvRows.map(({ label, value, highlight }) => (
            <div className="cv-cell" key={label}>
              <dt>{label}</dt>
              <dd className={highlight ? 'cv-gpa' : undefined}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="skills-grid">
        {skills.map(({ title, icon, description, stack, tags: skillTags }) => {
          const IconComponent = skillIcons[icon] ?? CodeIcon;
          return (
            <article className="skill-card" key={title}>
              <div className="skill-card-head">
                <span className="skill-icon" aria-hidden="true">
                  <IconComponent size={20} />
                </span>
                <h3>{title}</h3>
              </div>
              <p>{description}</p>
              {stack?.length > 0 && (
                <ul className="skill-stack" aria-label={`Core stack for ${title}`}>
                  {stack.map((item) => (
                    <li key={item.name}>
                      <span>{item.name}</span>
                      {item.badge && <small>{item.badge}</small>}
                    </li>
                  ))}
                </ul>
              )}
              <div className="skill-filter-links">
                <span className="skill-filter-label">Related projects:</span>
                <ul className="tag-list" aria-label={`Filter projects by ${title}`}>
                  {skillTags.filter((tag) => tags.includes(tag)).map((tag) => (
                    <li key={tag}>
                      <a
                        className="tag"
                        href={projectFilterUrl({ tag }).href}
                        onClick={(event) => onFilter(event, tag)}
                      >
                        {tagLabels[tag] ?? tag}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>

      <div className="journey-block">
        <h3 className="journey-heading">Engineering Timeline</h3>
        <ol className="timeline">
          {journey.map(({ period, org, title, detail, tags: stepTags }, index) => (
            <li className="timeline-item" key={period}>
              <span className={`timeline-node ${index === journey.length - 1 ? 'is-active' : ''}`} aria-hidden="true" />
              <div className="timeline-card">
                <div className="timeline-head">
                  <div>
                    <span className="timeline-org">{org}</span>
                    <h4>{title}</h4>
                  </div>
                  <span className="timeline-period">{period}</span>
                </div>
                <p>{detail}</p>
                {stepTags?.length > 0 && (
                  <div className="timeline-tags">
                    {stepTags.map((item) => (
                      <span className="timeline-tag" key={item}>{item}</span>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export default function App() {
  const [filters, setFilters] = useState(readFilters);
  const [searchText, setSearchText] = useState(filters.query);
  const [selectedProject, setSelectedProject] = useState(readProject);
  const [savedOnly, setSavedOnly] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const savedSlugs = useSavedProjects();
  const dialogTrigger = useRef(null);
  const closingWithBack = useRef(false);
  const searchInput = useRef(null);
  const savedFilter = useRef(null);
  const shownProjects = matchProjects(filters).filter((project) => !savedOnly || savedSlugs.has(project.slug));
  const noSavedProjects = savedOnly && savedSlugs.size === 0;

  useEffect(() => {
    function syncLocation() {
      const current = readFilters();
      setFilters(current);
      setSearchText(current.query);
      setSelectedProject(readProject());
      closingWithBack.current = false;
    }
    window.addEventListener('popstate', syncLocation);
    return () => window.removeEventListener('popstate', syncLocation);
  }, []);

  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    }
  }, []);

  useEffect(() => {
    function handleShortcut(event) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const toggleThemeQuick = useCallback(() => {
    const isDark = document.documentElement.dataset.theme === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    try {
      localStorage.setItem('phat-portfolio-theme', nextTheme);
    } catch {
      // Storage may be unavailable.
    }
    window.dispatchEvent(new CustomEvent('portfolio-theme-change', { detail: nextTheme }));
  }, []);

  function applyFilters(next) {
    const url = projectFilterUrl(next);
    if (url.href !== window.location.href) window.history.pushState(null, '', url);
    setFilters(next);
  }

  function submitSearch(event) {
    event.preventDefault();
    const query = searchText.trim();
    applyFilters({ ...filters, query });
    setSearchText(query);
  }

  function clearSearch(tag = filters.tag) {
    applyFilters({ tag, query: '' });
    setSearchText('');
    searchInput.current?.focus();
  }

  function followSkillLink(event, tag) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    setSavedOnly(false);
    applyFilters({ tag, query: '' });
    setSearchText('');
    const projectsSection = document.getElementById('projects');
    projectsSection.focus({ preventScroll: true });
    projectsSection.scrollIntoView({ block: 'start' });
  }

  function toggleSavedCard(slug) {
    if (savedOnly && savedSlugs.has(slug)) savedFilter.current?.focus();
    toggleSavedProject(slug);
  }

  function openProject(project, trigger = null) {
    const url = new URL(window.location.href);
    url.searchParams.set('project', project.slug);
    url.hash = 'projects';
    window.history.pushState({ projectDialog: true }, '', url);
    dialogTrigger.current = trigger;
    setSelectedProject(project);
  }

  function closeProject() {
    if (closingWithBack.current) return;
    if (window.history.state?.projectDialog) {
      closingWithBack.current = true;
      window.history.back();
      return;
    }

    const url = new URL(window.location.href);
    url.searchParams.delete('project');
    window.history.replaceState(window.history.state, '', url);
    setSelectedProject(null);
  }

  function restoreProjectFocus() {
    const trigger = dialogTrigger.current;
    const target = trigger?.isConnected ? trigger : document.getElementById('projects');
    target?.focus({ preventScroll: true });
    dialogTrigger.current = null;
  }

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <SiteHeader onOpenCommand={() => setCommandOpen(true)} />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About onFilter={followSkillLink} />
        <section className="section shell" aria-labelledby="projects-heading" id="projects" tabIndex={-1}>
          <div className="section-heading">
            <span className="section-eyebrow">Selected Work</span>
            <h2 id="projects-heading">Projects</h2>
            <p>Applied AI, data pipelines, ESP32 firmware, and web engineering projects published on GitHub.</p>
          </div>
          <form className="project-search no-print" role="search" onSubmit={submitSearch}>
            <div className="search-field">
              <label htmlFor="project-query">Search projects</label>
              <div className="search-input-wrap">
                <span className="search-icon" aria-hidden="true">
                  <SearchIcon size={17} />
                </span>
                <input
                  id="project-query"
                  name="q"
                  type="search"
                  placeholder="e.g. ESP32, SQL, RAG, Voice..."
                  value={searchText}
                  onChange={(event) => setSearchText(event.target.value)}
                  maxLength={100}
                  ref={searchInput}
                />
                {searchText && (
                  <button
                    type="button"
                    className="search-clear-inline"
                    aria-label="Clear search input"
                    onClick={() => clearSearch()}
                  >
                    <CloseIcon size={15} />
                  </button>
                )}
              </div>
            </div>
            <button className="button button-primary" type="submit">Search</button>
            {filters.query && (
              <button className="button button-secondary" type="button" onClick={() => clearSearch()}>
                Clear search
              </button>
            )}
          </form>
          <div className="project-filters no-print">
            <TagFilter tags={tags} activeTag={filters.tag} onChange={(tag) => applyFilters({ ...filters, tag })} />
            <button
              type="button"
              className="filter-chip saved-filter"
              aria-pressed={savedOnly}
              onClick={() => setSavedOnly((current) => !current)}
              ref={savedFilter}
            >
              Saved <span aria-hidden="true">{savedSlugs.size}</span>
            </button>
          </div>
          <p className="results-count" role="status">
            {shownProjects.length} {shownProjects.length === 1 ? 'project' : 'projects'}
          </p>
          {shownProjects.length > 0 ? (
            <ProjectList
              projects={shownProjects}
              savedSlugs={savedSlugs}
              onOpen={openProject}
              onToggleSaved={toggleSavedCard}
            />
          ) : (
            <div className="empty-state">
              <p>{noSavedProjects ? 'No saved projects yet.' : 'No matching projects found.'}</p>
              <button
                className="project-action"
                type="button"
                onClick={() => {
                  if (noSavedProjects) setSavedOnly(false);
                  clearSearch('all');
                }}
              >
                {noSavedProjects ? 'Show all projects' : 'Reset filters'}
              </button>
            </div>
          )}
        </section>
        <PhysicsLab />
        <GitHubRepos username={profile.username} githubUrl={profile.githubUrl} />
        <ContactSection />
      </main>
      <footer className="site-footer no-print">
        <div className="shell footer-inner">
          <div className="footer-brand-group">
            <a className="site-brand" href="#home">{profile.name}</a>
            <p>© 2026 · Engineering Physics, HCMUS</p>
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#lab">Lab</a>
            <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a className="back-to-top" href="#home">
              Back to top
              <ArrowUpIcon size={15} />
            </a>
          </nav>
        </div>
      </footer>
      <CommandMenu
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onOpenProject={(project) => openProject(project, null)}
        onToggleTheme={toggleThemeQuick}
      />
      <ProjectDialog
        project={selectedProject}
        saved={savedSlugs.has(selectedProject?.slug)}
        onToggleSaved={toggleSavedProject}
        onDismiss={closeProject}
        onClose={restoreProjectFocus}
      />
    </>
  );
}

import { ExternalLinkIcon, ForkIcon, GithubIcon, StarIcon } from './Icons.jsx';
import { useRepos } from '../hooks/useRepos.js';

const languageColors = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#555555',
  Vue: '#41b883',
  'Jupyter Notebook': '#DA5B0B',
};

function formatDate(dateString) {
  if (!dateString) return null;
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-US', { month: 'short', year: 'numeric' }).format(date);
}

export default function GitHubRepos({ username, githubUrl }) {
  const { isLoading, repos, error, isStale, canRetry, retry } = useRepos(username);

  return (
    <section className="section shell" aria-labelledby="github-heading" id="github">
      <div className="section-heading section-heading-row">
        <div>
          <span className="section-eyebrow">Open Source</span>
          <h2 id="github-heading">GitHub Repositories</h2>
          <p>Recently updated public repositories from GitHub.</p>
        </div>
        <a
          className="button button-secondary"
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <GithubIcon size={17} />
          @{username}
          <ExternalLinkIcon size={15} />
        </a>
      </div>

      <div aria-live="polite" aria-busy={isLoading}>
        {isLoading && repos.length === 0 && (
          <ul className="repo-grid" aria-label="Loading repositories from GitHub">
            {Array.from({ length: 6 }, (_, index) => (
              <li className="repo-card repo-skeleton" key={index} aria-hidden="true">
                <div className="skeleton-line skeleton-title" />
                <div className="skeleton-line skeleton-desc" />
                <div className="skeleton-line skeleton-meta" />
              </li>
            ))}
          </ul>
        )}

        {error && (
          <div className="repo-message flex flex-wrap items-center gap-x-4 gap-y-3">
            <p>{error}</p>
            <button
              className="button button-secondary disabled:opacity-50"
              type="button"
              onClick={retry}
              disabled={!canRetry}
            >
              Retry
            </button>
          </div>
        )}

        {isStale && <p className="repo-stale-note">Showing cached repositories from the last fetch.</p>}
        {!isLoading && (!error || isStale) && repos.length === 0 && (
          <p>No public repositories available to display.</p>
        )}

        {repos.length > 0 && (
          <ul className="repo-grid">
            {repos.map((repo) => {
              const updated = formatDate(repo.pushed_at);
              const dotColor = languageColors[repo.language] ?? 'var(--accent)';
              return (
                <li className="repo-card" key={repo.id}>
                  <div className="repo-card-top">
                    <h3>
                      <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
                        <span>{repo.name}</span>
                        <ExternalLinkIcon size={14} />
                      </a>
                    </h3>
                  </div>
                  <p>{repo.description || 'Applied engineering and experimentation repository.'}</p>
                  <div className="repo-meta">
                    {repo.language && (
                      <span className="repo-lang">
                        <span className="repo-lang-dot" style={{ backgroundColor: dotColor }} aria-hidden="true" />
                        {repo.language}
                      </span>
                    )}
                    <span className="repo-stat" aria-label={`${repo.stargazers_count ?? 0} stars`}>
                      <StarIcon size={14} />
                      {repo.stargazers_count ?? 0}
                    </span>
                    <span className="repo-stat" aria-label={`${repo.forks_count ?? 0} forks`}>
                      <ForkIcon size={14} />
                      {repo.forks_count ?? 0}
                    </span>
                    {updated && <span className="repo-updated">{updated}</span>}
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}

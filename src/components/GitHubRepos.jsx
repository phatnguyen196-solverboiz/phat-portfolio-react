import { useRepos } from '../hooks/useRepos.js';

export default function GitHubRepos({ username, githubUrl }) {
  const { isLoading, repos, error, isStale, canRetry, retry } = useRepos(username);

  return (
    <section className="section shell" aria-labelledby="github-heading" id="github">
      <div className="section-heading">
        <h2 id="github-heading">GitHub</h2>
        <p><a href={githubUrl}>@{username}</a></p>
      </div>
      <div aria-live="polite" aria-busy={isLoading}>
        {isLoading && <p>Đang tải kho mã nguồn từ GitHub…</p>}
        {error && (
          <div className="repo-message flex flex-wrap items-center gap-x-4 gap-y-3">
            <p>{error}</p>
            <button className="button button-secondary disabled:opacity-50" type="button" onClick={retry} disabled={!canRetry}>
              Thử lại
            </button>
          </div>
        )}
        {isStale && <p>Danh sách được lưu từ lần tải trước.</p>}
        {!isLoading && (!error || isStale) && repos.length === 0 && <p>Chưa có kho mã nguồn công khai để hiển thị.</p>}
        {repos.length > 0 && (
          <ul className="repo-grid">
            {repos.map((repo) => (
              <li className="repo-card" key={repo.id}>
                <h3><a href={repo.html_url}>{repo.name}</a></h3>
                {repo.description && <p>{repo.description}</p>}
                {repo.language && <span className="tag">{repo.language}</span>}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

import { useEffect, useState } from 'react';

const freshFor = 15 * 60 * 1000;
const keepFor = 24 * 60 * 60 * 1000;
const requestTimeout = 4000;
const backoff = 450;

class RepoRequestError extends Error {
  constructor(message, { retryable = false, retryAt = 0 } = {}) {
    super(message);
    this.retryable = retryable;
    this.retryAt = retryAt;
  }
}

function cacheKey(username) {
  return `portfolio:github-repos:v2:${username.toLowerCase()}`;
}

function isRepo(value) {
  return value && typeof value.id === 'number' && typeof value.name === 'string' &&
    typeof value.html_url === 'string' && value.html_url.startsWith('https://github.com/') &&
    (value.description == null || typeof value.description === 'string') &&
    (value.language == null || typeof value.language === 'string') &&
    (value.stargazers_count == null || typeof value.stargazers_count === 'number') &&
    (value.forks_count == null || typeof value.forks_count === 'number') &&
    (value.pushed_at == null || typeof value.pushed_at === 'string');
}

function readCache(username) {
  try {
    const data = JSON.parse(localStorage.getItem(cacheKey(username)));
    if (!data || !Number.isFinite(data.savedAt) || !Array.isArray(data.repos) || !data.repos.every(isRepo)) {
      return null;
    }
    const age = Date.now() - data.savedAt;
    return age >= 0 && age < keepFor ? { repos: data.repos, fresh: age < freshFor } : null;
  } catch {
    return null;
  }
}

function saveCache(username, repos) {
  try {
    localStorage.setItem(cacheKey(username), JSON.stringify({ savedAt: Date.now(), repos }));
  } catch {
    // Browsing modes that block storage still get the current response.
  }
}

function rateLimitEnds(response) {
  const now = Date.now();
  const retryAfter = response.headers.get('retry-after');
  if (retryAfter) {
    const seconds = Number(retryAfter);
    const end = Number.isFinite(seconds) ? now + seconds * 1000 : Date.parse(retryAfter);
    if (end >= now) return end;
  }
  if (response.headers.get('x-ratelimit-remaining') === '0') {
    const reset = Number(response.headers.get('x-ratelimit-reset')) * 1000;
    if (reset > now) return reset;
  }
  return now + 60_000;
}

async function fetchRepos(username, signal) {
  const endpoint = new URL(`https://api.github.com/users/${encodeURIComponent(username)}/repos`);
  endpoint.search = new URLSearchParams({ type: 'owner', sort: 'updated', direction: 'desc', per_page: '30' });

  const attempt = new AbortController();
  const cancelAttempt = () => attempt.abort();
  signal.addEventListener('abort', cancelAttempt, { once: true });
  const timer = setTimeout(() => {
    attempt.abort(new DOMException('GitHub request timed out', 'TimeoutError'));
  }, requestTimeout);

  try {
    const response = await fetch(endpoint, {
      signal: attempt.signal,
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (response.status === 403 || response.status === 429) {
      throw new RepoRequestError('GitHub rate limit reached. Please retry shortly.', {
        retryAt: rateLimitEnds(response),
      });
    }
    if (!response.ok) {
      throw new RepoRequestError('Unable to load repositories from GitHub right now.', {
        retryable: response.status >= 500,
      });
    }

    const repos = await response.json();
    if (!Array.isArray(repos)) throw new RepoRequestError('GitHub repository list is temporarily unavailable.');

    return repos
      .filter((repo) => isRepo(repo) && !repo.private && !repo.fork && !repo.archived)
      .slice(0, 6)
      .map(({ id, name, description, language, html_url, stargazers_count, forks_count, pushed_at }) => ({
        id,
        name,
        description,
        language,
        html_url,
        stargazers_count: stargazers_count ?? 0,
        forks_count: forks_count ?? 0,
        pushed_at: pushed_at ?? null,
      }));
  } catch (error) {
    throw attempt.signal.aborted ? attempt.signal.reason : error;
  } finally {
    clearTimeout(timer);
    signal.removeEventListener('abort', cancelAttempt);
  }
}

function repoError(error) {
  if (error instanceof RepoRequestError) return error;
  if (error?.name === 'TimeoutError') {
    return new RepoRequestError('GitHub took too long to respond. Please retry.', { retryable: true });
  }
  if (error instanceof TypeError) {
    return new RepoRequestError('Connection to GitHub was interrupted.', { retryable: true });
  }
  return new RepoRequestError('GitHub repository list is temporarily unavailable.');
}

export function useRepos(username) {
  const [retryRequest, setRetryRequest] = useState(null);
  const [result, setResult] = useState(null);
  const request = retryRequest?.username === username ? retryRequest.id : 0;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function loadRepos() {
      // Let Strict Mode clean up its first effect before making a request.
      await Promise.resolve();
      if (signal.aborted) return;

      const cached = readCache(username);
      if (cached && request === 0) {
        setResult({
          username,
          request,
          repos: cached.repos,
          isStale: !cached.fresh,
          isRefreshing: !cached.fresh,
        });
        if (cached.fresh) return;
      }

      for (let attempt = 0; attempt < 2; attempt += 1) {
        try {
          const repos = await fetchRepos(username, signal);
          if (signal.aborted) return;
          saveCache(username, repos);
          setResult({ username, request, repos });
          return;
        } catch (error) {
          if (signal.aborted) return;
          const failure = repoError(error);
          if (failure.retryable && attempt === 0) {
            await new Promise((resolve) => setTimeout(resolve, backoff));
            if (signal.aborted) return;
            continue;
          }
          setResult({
            username,
            request,
            error: failure.message,
            retryAt: failure.retryAt,
            repos: cached?.repos ?? [],
            isStale: cached !== null,
          });
        }
      }
    }

    loadRepos();
    return () => controller.abort();
  }, [request, username]);

  const latest = result?.username === username ? result : null;
  const current = latest?.request === request ? latest : null;
  const retryAt = current?.retryAt ?? 0;

  useEffect(() => {
    if (!retryAt) return;
    const timer = setTimeout(() => {
      setResult((previous) => previous?.retryAt === retryAt ? { ...previous, retryAt: 0 } : previous);
    }, Math.max(0, retryAt - Date.now()));
    return () => clearTimeout(timer);
  }, [retryAt]);

  function retry() {
    if (!current?.error || retryAt) return;
    setRetryRequest((previous) => ({ username, id: (previous?.id ?? 0) + 1 }));
  }

  return {
    isLoading: current === null || current.isRefreshing === true,
    repos: latest?.repos ?? [],
    error: current?.error,
    isStale: latest?.isStale ?? false,
    canRetry: Boolean(current?.error && !retryAt),
    retry,
  };
}

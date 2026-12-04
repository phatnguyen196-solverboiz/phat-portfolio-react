import { useEffect, useState } from 'react';

export function useRepos(username) {
  const [request, setRequest] = useState(0);
  const [result, setResult] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function getRepos() {
      try {
        const endpoint = new URL(`https://api.github.com/users/${encodeURIComponent(username)}/repos`);
        endpoint.search = new URLSearchParams({
          type: 'owner',
          sort: 'updated',
          direction: 'desc',
          per_page: '30',
        }).toString();

        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!response.ok) {
          throw new Error(
            response.status === 403 || response.status === 429
              ? 'GitHub tạm giới hạn số lượt truy cập. Bạn có thể thử lại sau.'
              : 'Hiện chưa tải được danh sách từ GitHub.',
          );
        }

        const repos = await response.json();
        if (!Array.isArray(repos)) throw new Error('Danh sách GitHub đang tạm thời không khả dụng.');
        if (!controller.signal.aborted) {
          setResult({
            username,
            request,
            repos: repos.filter((repo) => !repo.private && !repo.fork && !repo.archived).slice(0, 4),
          });
        }
      } catch (error) {
        if (!controller.signal.aborted) {
          setResult({
            username,
            request,
            error: error instanceof TypeError ? 'Kết nối tới GitHub bị gián đoạn.' : error.message,
          });
        }
      }
    }

    getRepos();
    return () => controller.abort();
  }, [request, username]);

  const current = result?.username === username && result.request === request ? result : null;

  return {
    isLoading: current === null,
    repos: current?.repos ?? [],
    error: current?.error,
    retry: () => setRequest((attempt) => attempt + 1),
  };
}

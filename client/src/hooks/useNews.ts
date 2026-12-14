
import { useEffect, useState } from 'react';

import { fetchNews } from '../services/newsApi';
import type { NewsResponse } from '../types';

export function useNews() {
  const [data, setData] =
    useState<NewsResponse | null>(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] =
    useState<string | null>(null);

  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const loadNews = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetchNews(
          controller.signal
        );

        if (!controller.signal.aborted) {
          setData(response);
        }
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          error instanceof Error
            ? error.message
            : 'Неизвестная ошибка загрузки'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    void loadNews();

    return () => {
      controller.abort();
    };
  }, [requestId]);

  const refresh = () => {
    setRequestId((previous) => previous + 1);
  };

  return {
    data,
    loading,
    error,
    refresh,
  };
}

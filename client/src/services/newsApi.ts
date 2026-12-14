
import type { NewsResponse } from '../types';

export async function fetchNews(
  signal?: AbortSignal
): Promise<NewsResponse> {
  const response = await fetch('/api/news', {
    signal,
    headers: {
      Accept: 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(
      'Не удалось загрузить новости. Попробуйте позже.'
    );
  }

  const data: NewsResponse = await response.json();

  if (!Array.isArray(data.articles)) {
    throw new Error(
      'Сервер вернул некорректные данные'
    );
  }

  return data;
}

import { APIRequestContext, expect, Page } from '@playwright/test';

export type ReadingStatus = 'WANT_TO_READ' | 'READING' | 'FINISHED';

export function uniqueTitle(label: string): string {
  return `${label} ${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

export async function createBook(
  request: APIRequestContext,
  options: { title: string; author?: string; status?: ReadingStatus; rating?: number | null }
): Promise<{ id: string; title: string; author: string; status: ReadingStatus; rating: number | null }> {
  const response = await request.post('/api/books', {
    data: { title: options.title, author: options.author ?? 'E2E Author' }
  });
  expect(response.status()).toBe(201);
  const payload = await response.json();
  const book = payload.book;
  if (options.status && options.status !== 'WANT_TO_READ') {
    const changed = await request.patch(`/api/books/${book.id}/status`, { data: { status: options.status } });
    expect(changed.ok()).toBeTruthy();
  }
  if (options.rating !== undefined && options.rating !== null) {
    const rated = await request.put(`/api/books/${book.id}/rating`, { data: { rating: options.rating } });
    expect(rated.ok()).toBeTruthy();
  }
  return book;
}

export async function openList(page: Page): Promise<void> {
  await page.goto('/books');
  await expect(page.getByRole('heading', { name: 'Your reading list' })).toBeVisible();
}

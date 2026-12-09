import { expect, test } from '@playwright/test';
import { createBook, openList, uniqueTitle } from './support';

test.describe('@READING/UC-02 view the book list', () => {
  test('shows book details and a rating for a finished book', async ({ page, request }) => {
    const title = uniqueTitle('UC02 finished');
    await createBook(request, { title, author: 'N. K. Jemisin', status: 'FINISHED', rating: 4 });
    await openList(page);
    const card = page.locator('.book-card').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(card).toContainText('N. K. Jemisin');
    await expect(card).toContainText('Finished');
    await expect(card).toContainText('4 / 5');
  });

  test('shows the empty-list state when the API returns no books', async ({ page }) => {
    await page.route('**/api/books', route => route.fulfill({ status: 200, contentType: 'application/json', body: '{"books":[]}' }));
    await page.goto('/books');
    await expect(page.getByRole('heading', { name: 'Your next favorite is waiting.' })).toBeVisible();
  });
});

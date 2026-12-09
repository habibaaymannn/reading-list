import { expect, test } from '@playwright/test';
import { openList, uniqueTitle } from './support';

test.describe('@READING/UC-01 add a book', () => {
  test('adds a title and author, defaulting an omitted author to NA', async ({ page, request }) => {
    const title = uniqueTitle('UC01');
    await openList(page);
    await page.getByRole('link', { name: 'Add a book' }).click();
    await page.getByLabel('Title').fill(title);
    await page.getByLabel('Author').fill('Octavia Butler');
    await page.getByRole('button', { name: 'Add to my list' }).click();
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
    await expect(page.getByText('Octavia Butler')).toBeVisible();
    await expect(page.getByText('Want to read')).toBeVisible();

    const omittedTitle = uniqueTitle('UC01 no author');
    await page.getByRole('link', { name: 'Add a book' }).click();
    await page.getByLabel('Title').fill(omittedTitle);
    await page.getByRole('button', { name: 'Add to my list' }).click();
    const response = await request.get('/api/books');
    const books = (await response.json()).books as Array<{ title: string; author: string }>;
    expect(books.find(book => book.title === omittedTitle)?.author).toBe('NA');
  });

  test('refuses to add a book without a title', async ({ page }) => {
    await openList(page);
    await page.getByRole('link', { name: 'Add a book' }).click();
    await page.getByRole('button', { name: 'Add to my list' }).click();
    await expect(page.getByRole('alert').getByText('The title is required.')).toBeVisible();
  });
});

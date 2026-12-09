import { expect, test } from '@playwright/test';
import { createBook, openList, uniqueTitle } from './support';

test.describe('@READING/UC-04 rate a finished book', () => {
  test('sets, replaces, and clears a Finished book rating', async ({ page, request }) => {
    const title = uniqueTitle('UC04 finished');
    await createBook(request, { title, status: 'FINISHED' });
    await openList(page);
    const card = page.locator('.book-card').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(card).toContainText('Not rated yet');
    await card.getByRole('button', { name: 'Add rating' }).click();
    await page.getByLabel('5').check();
    await page.getByRole('button', { name: 'Save rating' }).click();
    await expect(card).toContainText('5 / 5');

    await card.getByRole('button', { name: 'Edit rating' }).click();
    await page.getByLabel('2').check();
    await page.getByRole('button', { name: 'Save rating' }).click();
    await expect(card).toContainText('2 / 5');

    await card.getByRole('button', { name: 'Edit rating' }).click();
    await page.getByRole('button', { name: 'Clear rating' }).click();
    await expect(card).toContainText('Not rated yet');
  });

  test('does not offer rating for a book that is not Finished', async ({ page, request }) => {
    const title = uniqueTitle('UC04 reading');
    await createBook(request, { title, status: 'READING' });
    await openList(page);
    const card = page.locator('.book-card').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(card.getByRole('button', { name: 'Add rating' })).toHaveCount(0);
    await expect(card.getByRole('button', { name: 'Edit rating' })).toHaveCount(0);
  });
});

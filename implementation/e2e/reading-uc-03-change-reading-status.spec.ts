import { expect, test } from '@playwright/test';
import { createBook, openList, uniqueTitle } from './support';

test.describe('@READING/UC-03 change reading status', () => {
  test('moves through all statuses and retains its rating', async ({ page, request }) => {
    const title = uniqueTitle('UC03');
    await createBook(request, { title, status: 'FINISHED', rating: 5 });
    await openList(page);
    const card = page.locator('.book-card').filter({ has: page.getByRole('heading', { name: title }) });
    await expect(card).toContainText('5 / 5');

    await card.getByRole('button', { name: 'Change status' }).click();
    await page.getByLabel('Reading status').selectOption('WANT_TO_READ');
    await page.getByRole('button', { name: 'Save status' }).click();
    await expect(card).toContainText('Want to read');
    await expect(card).toContainText('Rating appears when finished');

    await card.getByRole('button', { name: 'Change status' }).click();
    await page.getByLabel('Reading status').selectOption('READING');
    await page.getByRole('button', { name: 'Save status' }).click();
    await expect(card).toContainText('Reading');

    await card.getByRole('button', { name: 'Change status' }).click();
    await page.getByLabel('Reading status').selectOption('FINISHED');
    await page.getByRole('button', { name: 'Save status' }).click();
    await expect(card).toContainText('Finished');
    await expect(card).toContainText('5 / 5');
  });
});

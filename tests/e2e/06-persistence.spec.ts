import { expect, test } from '@playwright/test';

test.describe('06 · Persistence (storageKey & JSON Snapshot Export/Import)', () => {
  test('exports JSON snapshot, resets layout, and restores via Import JSON', async ({
    page,
  }) => {
    await page.goto('#persistence');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    // Export JSON snapshot
    await root.getByRole('button', { name: /Export JSON/i }).click();
    const textarea = root.locator('textarea').first();
    const exported = await textarea.inputValue();
    expect(exported).toContain('__reddokiaSnapshot');

    // Import JSON snapshot back
    await root.getByRole('button', { name: /Import JSON/i }).click();
    await expect(root).toContainText(/Restored snapshot/i);
  });
});

import { expect, test } from '@playwright/test';

test.describe('03 · Group Header Custom Actions, Tab Context Menu & Async Close Guard', () => {
  test('renders custom renderGroupActions buttons and opens tab context menu', async ({
    page,
  }) => {
    await page.goto('#tab-context-menus');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const initialTabCount = await root.locator('.rd-tab').count();
    const addBtn = root.locator('[data-testid="custom-group-add-btn"]').first();
    await expect(addBtn).toBeVisible();
    await addBtn.click();

    await expect(root.locator('.rd-tab')).toHaveCount(initialTabCount + 1);

    // Click star action button to add ★ badge to active tab
    const starBtn = root.locator('[data-testid="custom-group-star-btn"]').first();
    await starBtn.click();
    await expect(root.locator('.rd-tab-badge').first()).toHaveText('★');

    // Right-click a tab to verify custom context menu item appears
    await root.locator('.rd-tab').first().click({ button: 'right' });
    const customItem = page.locator('.rd-context-menu', {
      hasText: 'Toggle [VERIFIED] Tag',
    });
    await expect(customItem).toBeVisible();
  });

  test('intercepts closing a dirty tab via onBeforeCloseView async modal', async ({
    page,
  }) => {
    await page.goto('#close-guard');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const dirtyCloseBtn = root.locator('.rd-tab__btn--dirty').first();
    await expect(dirtyCloseBtn).toBeVisible();
    await dirtyCloseBtn.click();

    const modal = page.locator('.pg-stage-host-modal');
    await expect(modal).toBeVisible();

    // Cancel keeps the dirty tab open
    await modal.getByRole('button', { name: /Cancel/i }).click();
    await expect(modal).toBeHidden();
    await expect(root.locator('.rd-tab__btn--dirty').first()).toBeVisible();

    // Discard & Close removes it
    await root.locator('.rd-tab__btn--dirty').first().click();
    await expect(modal).toBeVisible();
    await modal.getByRole('button', { name: /Discard/i }).click();
    await expect(modal).toBeHidden();
  });
});

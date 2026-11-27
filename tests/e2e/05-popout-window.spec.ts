import { expect, test } from '@playwright/test';

test.describe('05 · OS Pop-out Window & Child Window Event Delegation', () => {
  test('pops out a view into a child browser window and docks back cleanly on close', async ({
    page,
    context,
  }) => {
    await page.goto('#floating-and-state-keepalive');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const popupPromise = context.waitForEvent('page');
    await root.locator('.rd-tab').first().click({ button: 'right' });
    await root.locator('.rd-context-item', { hasText: /Pop-out/i }).first().click();
    const popup = await popupPromise;
    await popup.waitForLoadState('domcontentloaded');

    // Verify popout root and dock-back button render in child window
    await expect(popup.locator('.rd-popout')).toBeVisible();
    const dockBackBtn = popup.locator('.rd-popout__dock-btn');
    await expect(dockBackBtn).toBeVisible();

    // Click dock-back button inside the child window (closing it synchronously)
    await Promise.all([
      popup.waitForEvent('close'),
      dockBackBtn.click({ noWaitAfter: true }).catch(() => {}),
    ]);
    expect(popup.isClosed()).toBe(true);

    // Main window still alive with view docked back
    await expect(root.locator('.rd-tab').first()).toBeVisible();
  });
});

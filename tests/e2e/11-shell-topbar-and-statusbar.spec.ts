import { expect, test, type Page } from '@playwright/test';

async function openShellBarsPlayground(page: Page): Promise<void> {
  await page.goto('./#shell-bars');
  await expect(page.locator('.reddokia-root')).toBeVisible();
  const codeBtn = page.locator('.pg-header-drawer-rail button.pg-btn', {
    hasText: 'Code',
  });
  if (await codeBtn.evaluate((el) => el.classList.contains('pg-btn-active'))) {
    await codeBtn.click();
  }
  await expect(page.locator('.rd-topbar')).toBeVisible();
  await expect(page.locator('.rd-statusbar')).toBeVisible();
}

test.describe('Shell TopBar & StatusBar', () => {
  test('opens TopBar dropdown menu on click and closes it when clicking outside', async ({
    page,
  }) => {
    await openShellBarsPlayground(page);

    const fileMenuBtn = page.locator('.rd-topbar__menu-btn', {
      hasText: /^File$/,
    });
    await expect(fileMenuBtn).toHaveAttribute('aria-expanded', 'false');

    await fileMenuBtn.click();
    await expect(fileMenuBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('.rd-topbar__dropdown')).toBeVisible();

    await page.locator('.rd-group-body').first().click({
      position: { x: 24, y: 24 },
    });

    await expect(page.locator('.rd-topbar__dropdown')).toHaveCount(0);
    await expect(fileMenuBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('switches between open TopBar dropdown menus on pointer hover', async ({
    page,
  }) => {
    await openShellBarsPlayground(page);

    const fileMenuBtn = page.locator('.rd-topbar__menu-btn', {
      hasText: /^File$/,
    });
    const editMenuBtn = page.locator('.rd-topbar__menu-btn', {
      hasText: /^Edit$/,
    });

    await fileMenuBtn.click();
    await expect(fileMenuBtn).toHaveAttribute('aria-expanded', 'true');

    await editMenuBtn.hover();
    await expect(editMenuBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(fileMenuBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(
      page.locator('.rd-topbar__dropdown button.rd-context-item', {
        hasText: 'Split Right',
      })
    ).toBeVisible();
  });

  test('executes TopBar menu item action callback and closes menu on selection', async ({
    page,
  }) => {
    await openShellBarsPlayground(page);

    const root = page.locator('.reddokia-root');
    const statusBar = page.locator('.rd-statusbar');
    await expect(root).toHaveAttribute('data-reddokia-theme', 'dark');
    await expect(statusBar).toContainText('Theme: dark');

    await page
      .locator('.rd-topbar__menu-btn', { hasText: /^View$/ })
      .click();
    await page
      .locator('.rd-topbar__dropdown button.rd-context-item', {
        hasText: /Switch Theme/i,
      })
      .click();

    await expect(page.locator('.rd-topbar__dropdown')).toHaveCount(0);
    await expect(root).toHaveAttribute('data-reddokia-theme', 'light');
    await expect(statusBar).toContainText('Theme: light');
  });

  test('syncs custom TopBar right slot action with StatusBar right slot live', async ({
    page,
  }) => {
    await openShellBarsPlayground(page);

    const topBarThemeBtn = page.locator('.rd-topbar__right button');
    const statusBarRight = page.locator('.rd-statusbar__right').first();
    await expect(topBarThemeBtn).toContainText(/Switch to Light Theme/i);
    await expect(statusBarRight).toContainText('Theme: dark');

    await topBarThemeBtn.click();

    await expect(statusBarRight).toContainText('Theme: light');
    await expect(topBarThemeBtn).toContainText(/Switch to Dark Theme/i);
  });
});

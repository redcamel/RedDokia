import { expect, test, type Page } from '@playwright/test';

async function verifyFrameworkTabSwitching(
  page: Page,
  frameworkLabel: 'React' | 'Vue' | 'Svelte' | 'Vanilla'
): Promise<void> {
  const pageErrors: Error[] = [];
  page.on('pageerror', (err) => pageErrors.push(err));

  await page.goto('./#multi-tab-groups');
  await expect(page.locator('.reddokia-root')).toBeVisible();

  const fwTab = page.locator('.pg-fw-switch button[role="tab"]', {
    hasText: new RegExp(`^${frameworkLabel}$`),
  });
  await expect(fwTab).toBeVisible();
  if ((await fwTab.getAttribute('aria-selected')) !== 'true') {
    await fwTab.click();
  }
  await expect(fwTab).toHaveAttribute('aria-selected', 'true');

  const editorATab = page.locator('.rd-tab[data-tab-view-id="editor-a"]');
  const editorBTab = page.locator('.rd-tab[data-tab-view-id="editor-b"]');
  await expect(editorATab).toBeVisible();
  await expect(editorBTab).toBeVisible();
  await expect(editorATab).toHaveAttribute('aria-selected', 'true');

  await editorBTab.click();

  await expect(editorBTab).toHaveAttribute('aria-selected', 'true');
  await expect(editorATab).toHaveAttribute('aria-selected', 'false');
  await expect(page.locator('[data-view-host="editor-b"]')).toBeVisible();
  expect(pageErrors).toEqual([]);
}

test.describe('Multi-Framework Runtime Parity', () => {
  test('mounts and switches tabs cleanly in React runtime mode', async ({
    page,
  }) => {
    await verifyFrameworkTabSwitching(page, 'React');
  });

  test('mounts and switches tabs cleanly in Vue 3 runtime mode', async ({
    page,
  }) => {
    await verifyFrameworkTabSwitching(page, 'Vue');
  });

  test('mounts and switches tabs cleanly in Svelte 5 runtime mode', async ({
    page,
  }) => {
    await verifyFrameworkTabSwitching(page, 'Svelte');
  });

  test('mounts and switches tabs cleanly in Vanilla TS runtime mode', async ({
    page,
  }) => {
    await verifyFrameworkTabSwitching(page, 'Vanilla');
  });
});

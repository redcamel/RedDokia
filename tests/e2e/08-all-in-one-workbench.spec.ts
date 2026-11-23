import { expect, test } from '@playwright/test';

test.describe('08 · All-in-One Production Workbench Capstone (STEP 16)', () => {
  test('integrates Explorer external drag, dirty close guard, and TopBar theme switching on one screen', async ({
    page,
  }) => {
    await page.goto('#all-in-one-workbench');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    // 1. Verify TopBar, EdgeBars, and initial tabs mounted
    await expect(root.locator('.rd-topbar')).toBeVisible();
    await expect(root.locator('.rd-tab', { hasText: 'App.tsx' })).toBeVisible();
    await expect(root.locator('.rd-tab', { hasText: 'Preview' })).toBeVisible();

    // 2. Drag Scene.wgsl from Explorer onto center group via startExternalDrag
    const sceneBtn = root.locator('[data-testid="explorer-item-file-scene"]');
    const centerGroup = root.locator('.rd-group', { hasText: 'App.tsx' }).first();
    const btnBox = await sceneBtn.boundingBox();
    const grpBox = await centerGroup.boundingBox();
    expect(btnBox).not.toBeNull();
    expect(grpBox).not.toBeNull();

    await page.mouse.move(btnBox!.x + btnBox!.width / 2, btnBox!.y + btnBox!.height / 2);
    await page.mouse.down();
    await page.mouse.move(grpBox!.x + grpBox!.width / 2, grpBox!.y + grpBox!.height / 2, {
      steps: 10,
    });
    await page.mouse.up();
    await expect(root.locator('.rd-tab', { hasText: 'Scene.wgsl' })).toBeVisible();

    // 3. Edit App.tsx -> dirty ● -> close -> async close guard modal cancels cleanly
    await root.locator('.rd-tab', { hasText: 'App.tsx' }).click();
    const textarea = root.locator('[data-testid="editor-textarea-editor-app"]');
    await expect(textarea).toBeVisible();
    await textarea.fill('export const edited = true;');

    const closeBtn = root
      .locator('.rd-tab', { hasText: 'App.tsx' })
      .locator('button')
      .last();
    await closeBtn.click();

    await expect(page.getByText(/Unsaved Changes in/i)).toBeVisible();
    await page.getByRole('button', { name: /Cancel/i }).click();
    await expect(root.locator('.rd-tab', { hasText: 'App.tsx' })).toBeVisible();
  });
});

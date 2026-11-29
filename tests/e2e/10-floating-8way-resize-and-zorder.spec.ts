import { expect, test, type Page } from '@playwright/test';

async function openStep(page: Page, hash: string): Promise<void> {
  await page.goto(`./#${hash}`);
  await expect(page.locator('.reddokia-root')).toBeVisible();
  const codeBtn = page.locator('.pg-header-drawer-rail button.pg-btn', {
    hasText: 'Code',
  });
  if (await codeBtn.evaluate((el) => el.classList.contains('pg-btn-active'))) {
    await codeBtn.click();
  }
}

test.describe('Floating 8-Way Resize, Z-Order & Drag Modifiers', () => {
  test('promotes background floating window to top z-index when its body is clicked', async ({
    page,
  }) => {
    await openStep(page, 'floating-and-state-keepalive');

    await page
      .getByRole('button', { name: 'Float Non-Closable Tab' })
      .click();

    const win1 = page
      .locator('.rd-floating-window')
      .filter({ has: page.locator('[data-tab-view-id="non-closable-tab"]') });
    await expect(win1).toBeVisible();

    // Move win1 left so the second panel's Float button and win1's left body are unobstructed
    const win1HeaderBox = await win1.locator('.rd-floating-header').boundingBox();
    expect(win1HeaderBox).not.toBeNull();
    const w1StartX = win1HeaderBox!.x + win1HeaderBox!.width - 90;
    const w1StartY = win1HeaderBox!.y + win1HeaderBox!.height / 2;
    await page.mouse.move(w1StartX, w1StartY);
    await page.mouse.down();
    await page.mouse.move(Math.max(40, w1StartX - 280), w1StartY, { steps: 6 });
    await page.mouse.up();

    await page.getByRole('button', { name: 'Float EdgeBar Panel' }).click();

    const win2 = page
      .locator('.rd-floating-window')
      .filter({ has: page.locator('[data-tab-view-id="edgebar-panel"]') });
    await expect(win2).toBeVisible();

    const z1Before = await win1.evaluate((el) =>
      Number(getComputedStyle(el).zIndex)
    );
    const z2Before = await win2.evaluate((el) =>
      Number(getComputedStyle(el).zIndex)
    );
    expect(z2Before).toBeGreaterThan(z1Before);

    await win1.locator('.rd-floating-body').click({
      position: { x: 16, y: 16 },
    });

    const z1After = await win1.evaluate((el) =>
      Number(getComputedStyle(el).zIndex)
    );
    const z2After = await win2.evaluate((el) =>
      Number(getComputedStyle(el).zIndex)
    );
    expect(z1After).toBeGreaterThan(z2After);
  });

  test('resizes floating window width and height by dragging the bottom-right (se) corner handle', async ({
    page,
  }) => {
    await openStep(page, 'floating-and-state-keepalive');

    await page.getByRole('button', { name: 'Float Closable Tab' }).click();
    const floatingWin = page.locator('.rd-floating-window').first();
    await expect(floatingWin).toBeVisible();

    const beforeBox = await floatingWin.boundingBox();
    expect(beforeBox).not.toBeNull();

    const seHandle = floatingWin.locator('.rd-floating-resize-handle.se');
    const handleBox = await seHandle.boundingBox();
    expect(handleBox).not.toBeNull();

    const startX = handleBox!.x + handleBox!.width / 2;
    const startY = handleBox!.y + handleBox!.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 90, startY + 70, { steps: 8 });
    await page.mouse.up();

    const afterBox = await floatingWin.boundingBox();
    expect(afterBox).not.toBeNull();
    expect(afterBox!.width).toBeGreaterThan(beforeBox!.width + 60);
    expect(afterBox!.height).toBeGreaterThan(beforeBox!.height + 45);
  });

  test('resizes floating window from top-left (nw) handle while clamping to minWidth and minHeight', async ({
    page,
  }) => {
    await openStep(page, 'floating-and-state-keepalive');

    await page.getByRole('button', { name: 'Float Closable Tab' }).click();
    const floatingWin = page.locator('.rd-floating-window').first();
    await expect(floatingWin).toBeVisible();

    const beforeBox = await floatingWin.boundingBox();
    expect(beforeBox).not.toBeNull();

    const nwHandle = floatingWin.locator('.rd-floating-resize-handle.nw');
    const handleBox = await nwHandle.boundingBox();
    expect(handleBox).not.toBeNull();

    const startX = handleBox!.x + handleBox!.width / 2;
    const startY = handleBox!.y + handleBox!.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 500, startY + 400, { steps: 10 });
    await page.mouse.up();

    const afterBox = await floatingWin.boundingBox();
    expect(afterBox).not.toBeNull();
    expect(afterBox!.width).toBeGreaterThanOrEqual(240);
    expect(afterBox!.width).toBeLessThan(beforeBox!.width);
    expect(afterBox!.height).toBeGreaterThanOrEqual(152);
    expect(afterBox!.height).toBeLessThan(beforeBox!.height);
    expect(afterBox!.x).toBeGreaterThan(beforeBox!.x);
    expect(afterBox!.y).toBeGreaterThan(beforeBox!.y);
  });

  test('cancels active tab drag and leaves layout unchanged when Escape key is pressed mid-drag', async ({
    page,
  }) => {
    await openStep(page, 'quickstart');

    const groups = page.locator('.rd-group');
    await expect(groups).toHaveCount(2);

    const explorerTab = page.locator('.rd-tab[data-tab-view-id="explorer"]');
    const previewGroup = page
      .locator('.rd-group')
      .filter({ has: page.locator('[data-tab-view-id="preview"]') });
    const tabBox = await explorerTab.boundingBox();
    const targetBox = await previewGroup.boundingBox();
    expect(tabBox).not.toBeNull();
    expect(targetBox).not.toBeNull();

    await page.mouse.move(
      tabBox!.x + tabBox!.width / 2,
      tabBox!.y + tabBox!.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      targetBox!.x + targetBox!.width / 2,
      targetBox!.y + targetBox!.height / 2,
      { steps: 8 }
    );
    await expect(page.locator('.rd-drag-ghost')).toBeVisible();

    await page.keyboard.press('Escape');
    await page.mouse.up();

    await expect(page.locator('.rd-drag-ghost')).toHaveCount(0);
    await expect(groups).toHaveCount(2);
    await expect(page.locator('.rd-floating-window')).toHaveCount(0);
  });

  test('bypasses grid dock targets and forces floating tear-off when Alt key is held during drag', async ({
    page,
  }) => {
    await openStep(page, 'quickstart');

    const explorerTab = page.locator('.rd-tab[data-tab-view-id="explorer"]');
    const previewGroup = page
      .locator('.rd-group')
      .filter({ has: page.locator('[data-tab-view-id="preview"]') });
    const tabBox = await explorerTab.boundingBox();
    const targetBox = await previewGroup.boundingBox();
    expect(tabBox).not.toBeNull();
    expect(targetBox).not.toBeNull();

    await page.keyboard.down('Alt');
    await page.mouse.move(
      tabBox!.x + tabBox!.width / 2,
      tabBox!.y + tabBox!.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      targetBox!.x + targetBox!.width / 2,
      targetBox!.y + targetBox!.height / 2,
      { steps: 8 }
    );

    await expect(
      page.locator('.rd-drop-preview[data-preview-mode="float"]')
    ).toBeVisible();

    await page.mouse.up();
    await page.keyboard.up('Alt');

    await expect(page.locator('.rd-floating-window')).toHaveCount(1);
    await expect(
      page.locator('.rd-floating-window [data-tab-view-id="explorer"]')
    ).toBeVisible();
  });
});

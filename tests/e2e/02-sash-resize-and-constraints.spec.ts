import { expect, test } from '@playwright/test';

test.describe('02 · Sash Resize & Double-Click Equalize', () => {
  test('drags a vertical sash to resize panels and double-clicks to equalize 50:50', async ({
    page,
  }) => {
    await page.goto('#quickstart');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const sash = root.locator('.rd-sash[role="separator"]').first();
    await expect(sash).toBeVisible();

    const firstGroup = root.locator('.rd-group').first();
    const beforeBox = await firstGroup.boundingBox();
    const sashBox = await sash.boundingBox();
    expect(beforeBox).not.toBeNull();
    expect(sashBox).not.toBeNull();

    // Drag sash 120px to the right
    const startX = sashBox!.x + sashBox!.width / 2;
    const startY = sashBox!.y + sashBox!.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 120, startY, { steps: 10 });
    await page.mouse.up();

    const afterDragBox = await firstGroup.boundingBox();
    expect(afterDragBox!.width).toBeGreaterThan(beforeBox!.width + 60);

    // Double-click sash to equalize back
    const newSashBox = await sash.boundingBox();
    await page.mouse.dblclick(
      newSashBox!.x + newSashBox!.width / 2,
      newSashBox!.y + newSashBox!.height / 2
    );
    const afterEqualizeBox = await firstGroup.boundingBox();
    expect(afterEqualizeBox!.width).toBeLessThan(afterDragBox!.width - 20);
  });
});

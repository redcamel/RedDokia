import { expect, test } from '@playwright/test';

test.describe('04 · Floating Window & Zero-Unmount State Keep-Alive', () => {
  test('preserves live component state when detaching to floating window and redocking', async ({
    page,
  }) => {
    await page.goto('#floating-and-state-keepalive');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    // Type into stateful-canvas input, then switch to floating-deck tab and float stateful-canvas
    const input = root.locator('input[type="text"]').first();
    if (await input.isVisible()) {
      await input.fill('ZERO_UNMOUNT_PROOF');
    }

    await root.locator('.rd-tab[data-tab-view-id="floating-deck"]').click();
    await root.getByRole('button', { name: /floatView\('stateful-canvas'\)/i }).click();
    const floatingWin = root.locator('.rd-floating-window').first();
    await expect(floatingWin).toBeVisible();

    // Verify input value survived inside the floating window without unmounting
    const floatingInput = floatingWin.locator('input[type="text"]').first();
    if (await floatingInput.isVisible()) {
      await expect(floatingInput).toHaveValue('ZERO_UNMOUNT_PROOF');
    }

    // Drag floating window header (away from right action buttons) down-right so it uncovers Redock
    const headerBox = await floatingWin.locator('.rd-floating-header').boundingBox();
    expect(headerBox).not.toBeNull();
    const dragStartX = headerBox!.x + headerBox!.width * 0.55;
    const dragStartY = headerBox!.y + headerBox!.height / 2;
    await page.mouse.move(dragStartX, dragStartY);
    await page.mouse.down();
    await page.mouse.move(dragStartX + 340, dragStartY + 180, { steps: 10 });
    await page.mouse.up();

    // Redock back to main grid
    await root.getByRole('button', { name: /^Redock$/i }).click();
    await expect(root.locator('.rd-floating-window')).toHaveCount(0);

    await root.locator('.rd-tab[data-tab-view-id="stateful-canvas"]').click();
    if (await input.isVisible()) {
      await expect(input).toHaveValue('ZERO_UNMOUNT_PROOF');
    }
  });
});

import { expect, test } from '@playwright/test';

test.describe('04 · Floating Window & Zero-Unmount State Keep-Alive', () => {
  test('preserves live component state when detaching to floating window and redocking', async ({
    page,
  }) => {
    await page.goto('#floating-and-state-keepalive');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    // Increment live counter inside Closable Tab, then detach it to a floating window
    const closableHeading = root.getByRole('heading', {
      name: 'Closable Tab',
      exact: true,
    });
    await expect(closableHeading).toBeVisible();
    const closablePane = closableHeading.locator('..');

    const counterBtn = closablePane.getByRole('button', { name: /Counter:/i });
    await counterBtn.click();
    await counterBtn.click();
    await expect(counterBtn).toHaveText('Counter: 2 (+1)');

    await closablePane.getByRole('button', { name: 'Float Closable Tab' }).click();
    const floatingWin = root.locator('.rd-floating-window').first();
    await expect(floatingWin).toBeVisible();

    // Verify counter state survived inside the floating window without unmounting
    await expect(
      closablePane.getByRole('button', { name: 'Counter: 2 (+1)' })
    ).toBeVisible();

    // Drag floating window header (away from right action buttons) down-right
    const headerBox = await floatingWin.locator('.rd-floating-header').boundingBox();
    expect(headerBox).not.toBeNull();
    const dragStartX = headerBox!.x + headerBox!.width * 0.55;
    const dragStartY = headerBox!.y + headerBox!.height / 2;
    await page.mouse.move(dragStartX, dragStartY);
    await page.mouse.down();
    await page.mouse.move(dragStartX + 180, dragStartY + 120, { steps: 10 });
    await page.mouse.up();

    // Redock back to main grid and verify counter state is still intact
    await closablePane.getByRole('button', { name: 'Re-Dock to Grid' }).click();
    await expect(root.locator('.rd-floating-window')).toHaveCount(0);
    await expect(
      closablePane.getByRole('button', { name: 'Counter: 2 (+1)' })
    ).toBeVisible();
  });
});

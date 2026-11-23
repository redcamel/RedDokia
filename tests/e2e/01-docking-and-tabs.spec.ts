import { expect, test } from '@playwright/test';

test.describe('01 · Core Docking, Tab Activation & Drag-to-Dock', () => {
  test('renders quickstart split workspace and drags a tab to dock onto another group', async ({
    page,
  }) => {
    await page.goto('#quickstart');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const groups = root.locator('.rd-group');
    await expect(groups).toHaveCount(2);

    const tabs = root.locator('.rd-tab');
    await expect(tabs).toHaveCount(2);

    // Drag first tab onto the center of the second group to merge into a 2-tab group
    const firstTabBox = await tabs.nth(0).boundingBox();
    const secondGroupBox = await groups.nth(1).boundingBox();
    expect(firstTabBox).not.toBeNull();
    expect(secondGroupBox).not.toBeNull();

    await page.mouse.move(
      firstTabBox!.x + firstTabBox!.width / 2,
      firstTabBox!.y + firstTabBox!.height / 2
    );
    await page.mouse.down();
    await page.mouse.move(
      secondGroupBox!.x + secondGroupBox!.width / 2,
      secondGroupBox!.y + secondGroupBox!.height / 2,
      { steps: 12 }
    );
    await page.mouse.up();

    // After merging, 1 group should host both tabs
    await expect(root.locator('.rd-group')).toHaveCount(1);
    await expect(root.locator('.rd-tab')).toHaveCount(2);
  });

  test('switches active tabs inside a multi-tab group', async ({ page }) => {
    await page.goto('#multi-tab-groups');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const inactiveTab = root.locator('.rd-tab[aria-selected="false"]').first();
    await expect(inactiveTab).toBeVisible();
    const targetViewId = await inactiveTab.getAttribute('data-tab-view-id');
    expect(targetViewId).toBeTruthy();
    await inactiveTab.click();
    await expect(
      root.locator(`.rd-tab[data-tab-view-id="${targetViewId}"]`)
    ).toHaveAttribute('aria-selected', 'true');
  });
});

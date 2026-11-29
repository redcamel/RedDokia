import { expect, test, type Page } from '@playwright/test';

async function openEdgeBarPlayground(page: Page): Promise<void> {
  await page.goto('./#edgebar-sidebars');
  await expect(page.locator('.reddokia-root')).toBeVisible();
  const codeBtn = page.locator('.pg-header-drawer-rail button.pg-btn', {
    hasText: 'Code',
  });
  if (await codeBtn.evaluate((el) => el.classList.contains('pg-btn-active'))) {
    await codeBtn.click();
  }
  await expect(
    page.locator('.rd-edgebar--left .rd-edgebar__btn[data-edge-view-id="explorer"]')
  ).toBeVisible();
}

test.describe('EdgeBar 6-Slots & Tool Panels', () => {
  test('expands collapsed rightTopEdgeBar panel when clicking its EdgeBar icon', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const inspectorBtn = page.locator(
      '.rd-edgebar--right .rd-edgebar__btn[data-edge-slot="right-top"][data-edge-view-id="inspector"]'
    );
    await expect(inspectorBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(
      page.locator('.rd-group.edgebar-group [data-tab-view-id="inspector"]')
    ).toHaveCount(0);

    await inspectorBtn.click();

    await expect(inspectorBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.locator('.rd-group.edgebar-group [data-tab-view-id="inspector"]')
    ).toBeVisible();
  });

  test('collapses active leftTopEdgeBar panel when clicking its active EdgeBar icon again', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const explorerBtn = page.locator(
      '.rd-edgebar--left .rd-edgebar__btn[data-edge-slot="left-top"][data-edge-view-id="explorer"]'
    );
    await expect(explorerBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(
      page.locator('.rd-group.edgebar-group [data-tab-view-id="explorer"]')
    ).toBeVisible();

    await explorerBtn.click();

    await expect(explorerBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(
      page.locator('.rd-group.edgebar-group [data-tab-view-id="explorer"]')
    ).toHaveCount(0);
  });

  test('switches directly from Explorer to Search inside open leftTopEdgeBar without collapsing', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const explorerBtn = page.locator(
      '.rd-edgebar--left .rd-edgebar__btn[data-edge-slot="left-top"][data-edge-view-id="explorer"]'
    );
    const searchBtn = page.locator(
      '.rd-edgebar--left .rd-edgebar__btn[data-edge-slot="left-top"][data-edge-view-id="search"]'
    );
    await expect(explorerBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(searchBtn).toHaveAttribute('aria-expanded', 'false');

    await searchBtn.click();

    await expect(searchBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(explorerBtn).toHaveAttribute('aria-expanded', 'false');
    await expect(
      page.locator('.rd-group.edgebar-group [data-tab-view-id="search"]')
    ).toBeVisible();
  });

  test('resizes open leftTopEdgeBar panel width by dragging its adjacent sash handle', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const explorerGroup = page
      .locator('.rd-group.edgebar-group')
      .filter({ has: page.locator('[data-tab-view-id="explorer"]') });
    await expect(explorerGroup).toBeVisible();
    const beforeBox = await explorerGroup.boundingBox();
    expect(beforeBox).not.toBeNull();

    const horizSashes = page.locator('.rd-sash.rd-sash--horiz');
    const sashCount = await horizSashes.count();
    expect(sashCount).toBeGreaterThan(0);

    let targetSashBox: { x: number; y: number; width: number; height: number } | null =
      null;
    let bestDelta = Number.POSITIVE_INFINITY;
    const rightEdgeX = beforeBox!.x + beforeBox!.width;
    for (let i = 0; i < sashCount; i++) {
      const box = await horizSashes.nth(i).boundingBox();
      if (!box) continue;
      const centerX = box.x + box.width / 2;
      const delta = Math.abs(centerX - rightEdgeX);
      if (delta < bestDelta) {
        bestDelta = delta;
        targetSashBox = box;
      }
    }
    expect(targetSashBox).not.toBeNull();

    const startX = targetSashBox!.x + targetSashBox!.width / 2;
    const startY = targetSashBox!.y + targetSashBox!.height / 2;
    await page.mouse.move(startX, startY);
    await page.mouse.down();
    await page.mouse.move(startX + 70, startY, { steps: 8 });
    await page.mouse.up();

    await expect
      .poll(async () => (await explorerGroup.boundingBox())?.width ?? 0)
      .toBeGreaterThan(beforeBox!.width + 40);
  });

  test('moves an EdgeBar tool window to rightBottomEdgeBar via context menu Move To submenu', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const explorerBtn = page.locator(
      '.rd-edgebar--left .rd-edgebar__btn[data-edge-slot="left-top"][data-edge-view-id="explorer"]'
    );
    await explorerBtn.click({ button: 'right' });

    const contextMenu = page.locator('.rd-context-menu');
    await expect(contextMenu).toBeVisible();

    const moveToItem = contextMenu.locator('button.rd-context-item', {
      hasText: /Move to|다음으로 이동/i,
    });
    await moveToItem.hover();

    const submenu = page.locator('.rd-context-submenu');
    await expect(submenu).toBeVisible();

    const rightBottomItem = submenu.locator('button.rd-context-item', {
      hasText: /Right Bottom|오른쪽 맨 아래/i,
    });
    await rightBottomItem.click();

    await expect(
      page.locator(
        '.rd-edgebar--right .rd-edgebar__btn[data-edge-slot="right-bottom"][data-edge-view-id="explorer"]'
      )
    ).toBeVisible();
    await expect(explorerBtn).toHaveCount(0);
  });

  test('toggles EdgeBar tool window text labels via rail icon context menu', async ({
    page,
  }) => {
    await openEdgeBarPlayground(page);

    const leftBar = page.locator('.rd-edgebar--left');
    await expect(leftBar).not.toHaveClass(/rd-edgebar--labeled/);

    const explorerBtn = leftBar.locator(
      '.rd-edgebar__btn[data-edge-view-id="explorer"]'
    );
    await explorerBtn.click({ button: 'right' });

    const toggleNamesItem = page.locator(
      '.rd-context-menu button.rd-context-item',
      {
        hasText: /Show Tool Window Names|도구 창 이름 표시/i,
      }
    );
    await toggleNamesItem.click();

    await expect(leftBar).toHaveClass(/rd-edgebar--labeled/);
    await expect(leftBar.locator('.rd-edgebar__label').first()).toBeVisible();
  });
});

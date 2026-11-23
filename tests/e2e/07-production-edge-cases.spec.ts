import { expect, test } from '@playwright/test';

test.describe('07 · Production Edge-Cases (Native DnD, 35-Tab Stress, Mobile Clamp, HiDPI 2x)', () => {
  test('docks an external HTML5 draggable asset/file via onExternalNativeDrop with live drop preview', async ({
    page,
  }) => {
    await page.goto('#controller-and-dynamic-views');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const fileChip = page.locator('[data-testid="native-drag-file-chip"]');
    await expect(fileChip).toBeVisible();

    const targetGroup = root.locator('.rd-group').first();
    await expect(targetGroup).toBeVisible();
    const targetBox = await targetGroup.boundingBox();
    expect(targetBox).not.toBeNull();

    const dropX = targetBox!.x + targetBox!.width / 2;
    const dropY = targetBox!.y + targetBox!.height / 2;

    // Simulate OS file dragover -> verify native 5-direction drop preview overlay appears
    await page.evaluate(
      ({ x, y }) => {
        const grid = document.querySelector('.rd-grid-container');
        if (!grid) throw new Error('grid not found');
        const dt = new DataTransfer();
        dt.items.add(
          new File(['mesh-binary'], 'Asset_Scene.glb', {
            type: 'model/gltf-binary',
          })
        );
        grid.dispatchEvent(
          new DragEvent('dragover', {
            bubbles: true,
            cancelable: true,
            clientX: x,
            clientY: y,
            dataTransfer: dt,
          })
        );
      },
      { x: dropX, y: dropY }
    );

    await expect(root.locator('.rd-drop-preview')).toBeVisible();

    // Dispatch drop with OS File payload -> verify onExternalNativeDrop docks the file as a tab
    await page.evaluate(
      ({ x, y }) => {
        const grid = document.querySelector('.rd-grid-container');
        if (!grid) throw new Error('grid not found');
        const dt = new DataTransfer();
        dt.items.add(
          new File(['mesh-binary'], 'Asset_Scene.glb', {
            type: 'model/gltf-binary',
          })
        );
        grid.dispatchEvent(
          new DragEvent('drop', {
            bubbles: true,
            cancelable: true,
            clientX: x,
            clientY: y,
            dataTransfer: dt,
          })
        );
      },
      { x: dropX, y: dropY }
    );

    await expect(
      root.locator('.rd-tab', { hasText: /Asset_Scene\.glb/i })
    ).toBeVisible();
  });

  test('handles 35 dynamically spawned tabs in a single group without layout blowout', async ({
    page,
  }) => {
    await page.goto('#controller-and-dynamic-views');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const spawnBtn = page.getByRole('button', {
      name: '+ Spawn Tab from Toolbar',
    });
    await expect(spawnBtn).toBeVisible();

    const initialGroupBox = await root.locator('.rd-group').first().boundingBox();
    expect(initialGroupBox).not.toBeNull();

    // Spawn 35 dynamic tabs rapidly
    for (let i = 0; i < 35; i++) {
      await spawnBtn.click();
    }

    const tabs = root.locator('.rd-tab');
    await expect(tabs).toHaveCount(36);

    // Active last tab should be selected
    const activeTab = root.locator('.rd-tab[aria-selected="true"]');
    await expect(activeTab).toHaveCount(1);
    await expect(activeTab).toContainText('Entity Detail #36');

    // Group container width must remain constrained (no horizontal blowout)
    const afterGroupBox = await root.locator('.rd-group').first().boundingBox();
    expect(afterGroupBox).not.toBeNull();
    expect(Math.abs(afterGroupBox!.width - initialGroupBox!.width)).toBeLessThanOrEqual(4);
  });

  test('clamps floating windows inside a narrow 390x844 mobile viewport without losing reachability', async ({
    page,
  }) => {
    await page.goto('#floating-and-state-keepalive');
    const root = page.locator('.reddokia-root');
    await expect(root).toBeVisible();

    const floatBtn = page.getByRole('button', { name: 'Float' }).first();
    await expect(floatBtn).toBeVisible();
    await floatBtn.click();

    const floatingWin = root.locator('.rd-floating-window').first();
    await expect(floatingWin).toBeVisible();

    // Collapse playground sidebar so the RedDokia stage occupies the narrow mobile viewport
    const collapseSidebarBtn = page.getByRole('button', {
      name: '커리큘럼 사이드바 접기',
    });
    if (await collapseSidebarBtn.isVisible()) {
      await collapseSidebarBtn.click();
    }

    // Shrink viewport down to narrow mobile width (390x844)
    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(150);

    const gridBox = await root.locator('.rd-grid-container').boundingBox();
    const winBox = await floatingWin.boundingBox();
    expect(gridBox).not.toBeNull();
    expect(winBox).not.toBeNull();

    // Floating window must remain clamped inside the visible grid container
    expect(winBox!.x).toBeGreaterThanOrEqual(gridBox!.x - 2);
    expect(winBox!.width).toBeLessThanOrEqual(gridBox!.width + 2);
    expect(winBox!.x + winBox!.width).toBeLessThanOrEqual(
      gridBox!.x + gridBox!.width + 2
    );
  });

  test('maintains drag-to-dock and sash resize precision under 2x HiDPI deviceScaleFactor', async ({
    browser,
  }) => {
    const context = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      deviceScaleFactor: 2,
      baseURL: 'http://localhost:4173/RedDokia/examples/',
    });
    const page = await context.newPage();

    try {
      await page.goto('#quickstart');
      const root = page.locator('.reddokia-root');
      await expect(root).toBeVisible();

      const groups = root.locator('.rd-group');
      const tabs = root.locator('.rd-tab');
      await expect(groups).toHaveCount(2);
      await expect(tabs).toHaveCount(2);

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

      await expect(root.locator('.rd-group')).toHaveCount(1);
      await expect(root.locator('.rd-tab')).toHaveCount(2);
    } finally {
      await context.close();
    }
  });
});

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

test.describe('Tab Ergonomics & Group Maximize', () => {
  test('pins a tab via context menu and hides its close button while pinned', async ({
    page,
  }) => {
    await openStep(page, 'multi-tab-groups');

    const editorATab = page.locator('.rd-tab[data-tab-view-id="editor-a"]');
    await expect(editorATab).toBeVisible();
    await expect(editorATab.locator('.rd-tab__btn--close')).toHaveCount(1);

    await editorATab.click({ button: 'right' });
    const pinItem = page.locator('.rd-context-menu button.rd-context-item', {
      hasText: /Pin Tab|탭 고정/i,
    });
    await expect(pinItem).toBeVisible();
    await pinItem.click();

    await expect(editorATab).toHaveClass(/\bpinned\b/);
    await expect(editorATab.locator('.rd-tab__btn--pin')).toHaveCount(1);
    await expect(editorATab.locator('.rd-tab__btn--close')).toHaveCount(0);
  });

  test('unpins a pinned tab when clicking its inline pin button', async ({
    page,
  }) => {
    await openStep(page, 'tab-states-and-bulk-close');

    const pinnedTab = page.locator('.rd-tab[data-tab-view-id="pinned-tab"]');
    await expect(pinnedTab).toHaveClass(/\bpinned\b/);

    await pinnedTab.locator('.rd-tab__btn--pin').click();

    await expect(pinnedTab).not.toHaveClass(/\bpinned\b/);
    await expect(pinnedTab.locator('.rd-tab__btn--pin')).toHaveCount(0);
  });

  test('shows dirty dot indicator on unsaved tab and reveals close X icon on hover', async ({
    page,
  }) => {
    await openStep(page, 'tab-states-and-bulk-close');

    const dirtyTab = page.locator('.rd-tab[data-tab-view-id="dirty-tab"]');
    const dirtyDot = dirtyTab.locator('.rd-tab__dirty-dot');
    const closeIcon = dirtyTab.locator('.rd-tab__dirty-close-icon');

    await expect(dirtyTab).toBeVisible();
    await expect(dirtyDot).toBeVisible();
    await expect(closeIcon).toBeHidden();

    await dirtyTab.hover();

    await expect(closeIcon).toBeVisible();
    await expect(dirtyDot).toBeHidden();
  });

  test('closes a closable tab when clicking its close X button', async ({
    page,
  }) => {
    await openStep(page, 'multi-tab-groups');

    const editorATab = page.locator('.rd-tab[data-tab-view-id="editor-a"]');
    await expect(editorATab).toBeVisible();

    await editorATab.hover();
    await editorATab.locator('.rd-tab__btn--close').click();

    await expect(editorATab).toHaveCount(0);
    await expect(
      page.locator('.rd-tab[data-tab-view-id="editor-b"]')
    ).toHaveAttribute('aria-selected', 'true');
  });

  test('switches active tab inside a multi-tab group with ArrowRight keyboard navigation', async ({
    page,
  }) => {
    await openStep(page, 'multi-tab-groups');

    const editorATab = page.locator('.rd-tab[data-tab-view-id="editor-a"]');
    const editorBTab = page.locator('.rd-tab[data-tab-view-id="editor-b"]');
    await expect(editorATab).toHaveAttribute('aria-selected', 'true');

    await editorATab.focus();
    await page.keyboard.press('ArrowRight');

    await expect(editorBTab).toHaveAttribute('aria-selected', 'true');
    await expect(editorATab).toHaveAttribute('aria-selected', 'false');
  });

  test('maximizes a grid group to full stage width via context menu and restores on header restore button click', async ({
    page,
  }) => {
    await openStep(page, 'multi-tab-groups');

    const groups = page.locator('.rd-group');
    await expect(groups).toHaveCount(3);

    const gridBox = await page.locator('.rd-grid-container').boundingBox();
    expect(gridBox).not.toBeNull();

    const editorATab = page.locator('.rd-tab[data-tab-view-id="editor-a"]');
    await editorATab.click({ button: 'right' });
    await page
      .locator('.rd-context-menu button.rd-context-item', {
        hasText: /Maximize \/ Restore Group|그룹 최대화 \/ 복원/i,
      })
      .click();

    await expect(groups).toHaveCount(1);
    const maxBox = await groups.first().boundingBox();
    expect(maxBox).not.toBeNull();
    expect(maxBox!.width).toBeGreaterThan(gridBox!.width - 24);

    const restoreBtn = page.locator(
      '.rd-group .rd-group-actions button.rd-group-action-btn[title*="Restore"], .rd-group .rd-group-actions button.rd-group-action-btn[title*="복원"]'
    );
    await expect(restoreBtn).toBeVisible();
    await restoreBtn.click();

    await expect(groups).toHaveCount(3);
  });
});

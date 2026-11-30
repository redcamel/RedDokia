import { describe, expect, it, vi } from 'vitest';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';
import {
  buildEdgeBarContextMenuItems,
  buildTabContextMenuItems,
} from '../../../src/core/dom/TabContextMenuDom';

function createStoreWithMenu(
  options: Partial<ConstructorParameters<typeof RedDokiaStore>[0]>
) {
  return new RedDokiaStore({
    views: [
      { id: 'doc-a', title: 'Doc A' },
      { id: 'doc-b', title: 'Doc B' },
    ],
    layout: {
      contents: ['doc-a', 'doc-b'],
    },
    ...options,
  });
}

describe('Unified tabContextMenu API (SPEC 193)', () => {
  it('appends custom items below built-in items when passing a callback shorthand', () => {
    const store = createStoreWithMenu({
      tabContextMenu: () => [
        {
          id: 'custom-one',
          label: 'Custom Action',
          action: () => {},
        },
      ],
    });

    const items = buildTabContextMenuItems(store, 'doc-a', 'contents');
    expect(items.some((item) => item.id === 'close-tab')).toBe(true);
    expect(items[items.length - 1].id).toBe('custom:custom-one');
    expect(items[items.length - 1].dividerBefore).toBe(true);
  });

  it('hides built-in items and renders only returned items when mode is replace', () => {
    const onCustom = vi.fn();
    const onDisabled = vi.fn();
    const store = createStoreWithMenu({
      tabContextMenu: {
        mode: 'replace',
        items: ({ defaultItems }) => {
          expect(defaultItems.some((item) => item.id === 'close-tab')).toBe(true);
          return [
            {
              id: 'only-custom',
              label: 'Only Custom',
              action: onCustom,
            },
            {
              id: 'disabled-item',
              label: 'Disabled Item',
              disabled: true,
              action: onDisabled,
            },
          ];
        },
      },
    });

    const items = buildTabContextMenuItems(store, 'doc-a', 'contents');
    expect(items.map((item) => item.id)).toEqual([
      'only-custom',
      'disabled-item',
    ]);
    expect(items[1].disabled).toBe(true);

    items[0].onClick();
    items[1].onClick();
    expect(onCustom).toHaveBeenCalledTimes(1);
    expect(onDisabled).not.toHaveBeenCalled();
  });

  it('allows selectively reusing defaultItems in replace mode', () => {
    const store = createStoreWithMenu({
      tabContextMenu: {
        mode: 'replace',
        items: ({ defaultItems }) => [
          ...defaultItems.filter((item) => item.id === 'close-tab'),
          {
            id: 'verify',
            label: 'Verify Tab',
            dividerBefore: true,
            action: () => {},
          },
        ],
      },
    });

    const items = buildTabContextMenuItems(store, 'doc-a', 'contents');
    expect(items.map((item) => item.id)).toEqual(['close-tab', 'verify']);
  });

  it('prefers per-view viewSchema.tabContextMenu over global tabContextMenu and inherits across templateId clones', () => {
    const onGlobal = vi.fn();
    const onViewStatic = vi.fn();
    const store = new RedDokiaStore({
      views: [
        { id: 'global-tab', title: 'Global Tab' },
        {
          id: 'custom-replace-tab',
          title: 'Custom Replace Tab',
          tabContextMenu: {
            mode: 'replace',
            items: [
              {
                id: 'view-only-action',
                label: 'View Only Action',
                action: onViewStatic,
              },
            ],
          },
        },
        {
          id: 'doc-template',
          templateId: 'doc-template',
          title: 'Template',
          tabContextMenu: {
            mode: 'replace',
            items: ({ viewId }) => [
              {
                id: `tpl-${viewId}`,
                label: `Template Action (${viewId})`,
                action: () => {},
              },
            ],
          },
        },
      ],
      layout: {
        contents: ['global-tab', 'custom-replace-tab'],
      },
      tabContextMenu: () => [
        { id: 'global-item', label: 'Global Item', action: onGlobal },
      ],
    });

    // 1. global-tab falls back to global tabContextMenu (append mode)
    const globalItems = buildTabContextMenuItems(store, 'global-tab', 'contents');
    expect(globalItems.some((item) => item.id === 'close-tab')).toBe(true);
    expect(globalItems[globalItems.length - 1].id).toBe('custom:global-item');

    // 2. custom-replace-tab uses its own per-view replace config
    const perViewItems = buildTabContextMenuItems(
      store,
      'custom-replace-tab',
      'contents'
    );
    expect(perViewItems.map((item) => item.id)).toEqual(['view-only-action']);
    perViewItems[0].onClick();
    expect(onViewStatic).toHaveBeenCalledTimes(1);
    expect(onGlobal).not.toHaveBeenCalled();

    // 3. dynamic view cloned from templateId inherits template's tabContextMenu
    store.controller.openView('cloned-doc-1', {
      templateId: 'doc-template',
      targetGroupId: 'contents',
    });
    const clonedItems = buildTabContextMenuItems(
      store,
      'cloned-doc-1',
      'contents'
    );
    expect(clonedItems.map((item) => item.id)).toEqual(['tpl-cloned-doc-1']);
  });
});

describe('EdgeBar Icon Right-Click Context Menu (SPEC 203)', () => {
  it('builds Hide, 6-slot Move to submenu (disabling current slot), Float/Pop-out, and Show Tool Window Names toggle', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'doc-main', title: 'Main Doc' },
        { id: 'explorer', title: 'Explorer' },
        { id: 'outline', title: 'Outline' },
        { id: 'inspector', title: 'Inspector' },
      ],
      layout: {
        contents: ['doc-main'],
        leftTopEdgeBar: { children: ['explorer', 'outline'], size: 240 },
        rightTopEdgeBar: { children: ['inspector'], size: 240, collapsed: true },
      },
    });

    const leftGroup = store
      .getAllGroups()
      .find((g) => g.edgeSlot === 'left-top')!;
    const items = buildEdgeBarContextMenuItems(
      store,
      'explorer',
      leftGroup.id,
      'left-top'
    );

    expect(items.map((i) => i.id)).toEqual([
      'edge-hide',
      'edge-move-to',
      'edge-float',
      'edge-popout',
      'edge-show-names',
    ]);

    // Active expanded EdgeBar item -> Hide is enabled
    const hideItem = items.find((i) => i.id === 'edge-hide')!;
    expect(hideItem.disabled).toBe(false);

    // Move to submenu has all 6 slots and disables the current slot ('left-top')
    const moveItem = items.find((i) => i.id === 'edge-move-to')!;
    expect(moveItem.children).toHaveLength(6);
    expect(moveItem.children!.map((c) => c.id)).toEqual([
      'edge-move-to:left-top',
      'edge-move-to:left-bottom',
      'edge-move-to:bottom-left',
      'edge-move-to:bottom-right',
      'edge-move-to:right-bottom',
      'edge-move-to:right-top',
    ]);
    expect(moveItem.children![0].disabled).toBe(true);
    expect(moveItem.children![5].disabled).toBe(false);

    // Move 'explorer' to 'right-top' -> moves view and auto-collapses old 'left-top' slot
    moveItem.children![5].onClick();
    const leftAfterMove = store
      .getAllGroups()
      .find((g) => g.edgeSlot === 'left-top');
    const rightAfterMove = store
      .getAllGroups()
      .find((g) => g.edgeSlot === 'right-top');
    expect(leftAfterMove?.views).toEqual(['outline']);
    expect(leftAfterMove?.collapsed).toBe(true);
    expect(rightAfterMove?.views).toContain('explorer');

    // Toggle Show Tool Window Names & verify snapshot roundtrip persistence
    const showNamesItem = items.find((i) => i.id === 'edge-show-names')!;
    expect(showNamesItem.checked).toBe(false);
    showNamesItem.onClick();
    expect(store.layoutState.edgeBars.showLabels).toBe(true);

    const json = store.controller.exportLayoutJson();
    store.controller.setEdgeBarLabelsVisible(false);
    expect(store.layoutState.edgeBars.showLabels).toBe(false);
    expect(store.controller.importLayoutJson(json)).toBe(true);
    expect(store.layoutState.edgeBars.showLabels).toBe(true);
  });

  it('orders Close section at the top, omits bulk-close on single-tab groups, omits Pin/Close on closable:false single tabs, and removes pseudo-shortcuts', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer', closable: false },
        { id: 'console', title: 'Console' },
        { id: 'editor-a', title: 'Editor A', dirty: true },
        { id: 'editor-b', title: 'Editor B' },
      ],
      layout: {
        contents: {
          children: [['explorer'], ['console'], ['editor-a', 'editor-b']],
        },
      },
    });

    const groups = store.getAllGroups();
    const explorerGroup = groups.find((g) => g.views.includes('explorer'))!;
    const consoleGroup = groups.find((g) => g.views.includes('console'))!;
    const editorGroup = groups.find((g) => g.views.includes('editor-a'))!;

    // 1. Single non-closable tab ('explorer') -> no toggle-pin, no close-tab, no bulk-close section
    const explorerMenu = buildTabContextMenuItems(
      store,
      'explorer',
      explorerGroup.id
    );
    expect(explorerMenu.map((i) => i.id)).toEqual([
      'float-view',
      'popout-view',
      'maximize-group',
      'lock-group',
    ]);
    expect(explorerMenu.every((i) => !i.shortcut && !i.danger)).toBe(true);

    // 2. Single closable tab ('console') -> close-tab at top, then toggle-pin, no bulk-close clutter
    const consoleMenu = buildTabContextMenuItems(
      store,
      'console',
      consoleGroup.id
    );
    expect(consoleMenu.map((i) => i.id)).toEqual([
      'close-tab',
      'toggle-pin',
      'float-view',
      'popout-view',
      'maximize-group',
      'lock-group',
    ]);

    // 3. Multi-tab group ('editor-b', rightmost tab) -> Close section first, close-right disabled
    const editorBMenu = buildTabContextMenuItems(
      store,
      'editor-b',
      editorGroup.id
    );
    expect(editorBMenu.slice(0, 6).map((i) => i.id)).toEqual([
      'close-tab',
      'close-others',
      'close-right',
      'close-saved',
      'close-all',
      'toggle-pin',
    ]);
    expect(editorBMenu.find((i) => i.id === 'close-others')?.disabled).toBe(
      false
    );
    expect(editorBMenu.find((i) => i.id === 'close-right')?.disabled).toBe(
      true
    );
    expect(editorBMenu.find((i) => i.id === 'close-saved')?.disabled).toBe(
      false
    );
    expect(editorBMenu.find((i) => i.id === 'close-all')?.disabled).toBe(false);
    expect(editorBMenu.every((i) => !i.shortcut && !i.danger)).toBe(true);
  });
});

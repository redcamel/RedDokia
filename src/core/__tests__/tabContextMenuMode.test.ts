import { describe, expect, it, vi } from 'vitest';
import { RedDokiaStore } from '../RedDokiaStore';
import { buildTabContextMenuItems } from '../dom/TabContextMenuDom';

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

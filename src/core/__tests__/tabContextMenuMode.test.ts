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

describe('tabContextMenuMode & defaultItems (SPEC 191)', () => {
  it('appends custom items below built-in items by default (append mode)', () => {
    const store = createStoreWithMenu({
      getTabContextMenuItems: () => [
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

  it('hides built-in items and renders only returned items in replace mode', () => {
    const onCustom = vi.fn();
    const onDisabled = vi.fn();
    const store = createStoreWithMenu({
      tabContextMenuMode: 'replace',
      getTabContextMenuItems: ({ defaultItems }) => {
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
      tabContextMenuMode: 'replace',
      getTabContextMenuItems: ({ defaultItems }) => [
        ...defaultItems.filter((item) => item.id === 'close-tab'),
        {
          id: 'verify',
          label: 'Verify Tab',
          dividerBefore: true,
          action: () => {},
        },
      ],
    });

    const items = buildTabContextMenuItems(store, 'doc-a', 'contents');
    expect(items.map((item) => item.id)).toEqual(['close-tab', 'verify']);
  });

  it('prefers per-view viewSchema.contextMenuItems and contextMenuMode over global options (SPEC 192)', () => {
    const onGlobal = vi.fn();
    const onViewStatic = vi.fn();
    const store = new RedDokiaStore({
      views: [
        { id: 'global-tab', title: 'Global Tab' },
        {
          id: 'custom-replace-tab',
          title: 'Custom Replace Tab',
          contextMenuMode: 'replace',
          contextMenuItems: [
            {
              id: 'view-only-action',
              label: 'View Only Action',
              action: onViewStatic,
            },
          ],
        },
        {
          id: 'doc-template',
          templateId: 'doc-template',
          title: 'Template',
          contextMenuMode: 'replace',
          contextMenuItems: ({ viewId }) => [
            {
              id: `tpl-${viewId}`,
              label: `Template Action (${viewId})`,
              action: () => {},
            },
          ],
        },
      ],
      layout: {
        contents: ['global-tab', 'custom-replace-tab'],
      },
      getTabContextMenuItems: () => [
        { id: 'global-item', label: 'Global Item', action: onGlobal },
      ],
    });

    // 1. global-tab falls back to global getTabContextMenuItems (append mode)
    const globalItems = buildTabContextMenuItems(store, 'global-tab', 'contents');
    expect(globalItems.some((item) => item.id === 'close-tab')).toBe(true);
    expect(globalItems[globalItems.length - 1].id).toBe('custom:global-item');

    // 2. custom-replace-tab uses its own per-view static array in replace mode
    const perViewItems = buildTabContextMenuItems(
      store,
      'custom-replace-tab',
      'contents'
    );
    expect(perViewItems.map((item) => item.id)).toEqual(['view-only-action']);
    perViewItems[0].onClick();
    expect(onViewStatic).toHaveBeenCalledTimes(1);
    expect(onGlobal).not.toHaveBeenCalled();

    // 3. dynamic view cloned from templateId inherits template's contextMenuItems & contextMenuMode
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

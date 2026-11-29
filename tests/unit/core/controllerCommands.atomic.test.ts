import { describe, expect, it, vi } from 'vitest';
import { findGroupByIdInTree, RedDokiaStore } from '../../../src/core/RedDokiaStore';

describe('RedDokiaStore controller commands', () => {
  it('openView switches activeViewId when target view is inside a grid group', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'doc-a', title: 'Doc A' },
        { id: 'doc-b', title: 'Doc B' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['doc-a', 'doc-b'],
          activeViewId: 'doc-a',
        },
      },
    });

    store.controller.openView('doc-b');

    const group = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(group?.activeViewId).toBe('doc-b');
    expect(store.getActiveViewId()).toBe('doc-b');
  });

  it('openView uncollapses EdgeBar slot when target view belongs to a collapsed EdgeBar', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'explorer', title: 'Explorer' },
        { id: 'editor', title: 'Editor' },
      ],
      layout: {
        leftTopEdgeBar: {
          id: 'grp-left',
          children: ['explorer'],
          collapsed: true,
        },
        contents: {
          id: 'grp-main',
          children: ['editor'],
        },
      },
    });

    expect(store.getEdgeGroups().leftTopEdgeBar?.collapsed).toBe(true);

    store.controller.openView('explorer');

    const leftBar = store.getEdgeGroups().leftTopEdgeBar;
    expect(leftBar?.collapsed).toBe(false);
    expect(leftBar?.activeViewId).toBe('explorer');
  });

  it('openView brings floating window to highest zOrder when target view is floating', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v1', title: 'V1' },
        { id: 'v2', title: 'V2' },
        { id: 'v3', title: 'V3' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['v1', 'v2', 'v3'],
        },
      },
    });

    store.controller.floatView('v1');
    store.controller.floatView('v2');
    const beforeFloats = store.controller.getLayoutState().floatingGroups ?? [];
    const v1Before = beforeFloats.find((fg) => fg.views.includes('v1'));
    const v2Before = beforeFloats.find((fg) => fg.views.includes('v2'));
    expect(v1Before?.zOrder).toBe(1);
    expect(v2Before?.zOrder).toBe(2);

    store.controller.openView('v1');

    const afterFloats = store.controller.getLayoutState().floatingGroups ?? [];
    const v1After = afterFloats.find((fg) => fg.views.includes('v1'));
    const v2After = afterFloats.find((fg) => fg.views.includes('v2'));
    expect(v1After?.zOrder).toBe(2);
    expect(v2After?.zOrder).toBe(1);
    expect(store.controller.getLayoutState().activeGroupId).toBe(v1After?.id);
  });

  it('updateView patches only the target view dirty flag without mutating other metadata', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'doc-a', title: 'Doc A', icon: 'Layers', badge: '3' },
        { id: 'doc-b', title: 'Doc B', icon: 'Terminal' },
      ],
      layout: {
        contents: { id: 'grp-main', children: ['doc-a', 'doc-b'] },
      },
    });

    store.controller.updateView('doc-a', { dirty: true });

    const docA = store.getViewsMap().get('doc-a');
    const docB = store.getViewsMap().get('doc-b');
    expect(docA?.dirty).toBe(true);
    expect(docA?.title).toBe('Doc A');
    expect(docA?.icon).toBe('Layers');
    expect(docA?.badge).toBe('3');
    expect(docB?.dirty).toBeUndefined();
  });

  it('togglePinView updates pinned flag and re-sorts the group tabs immediately', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 't1', title: 'Tab 1' },
        { id: 't2', title: 'Tab 2' },
        { id: 't3', title: 'Tab 3' },
      ],
      layout: {
        contents: { id: 'grp-main', children: ['t1', 't2', 't3'] },
      },
    });

    store.controller.togglePinView('t3');

    const grp = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(store.getViewsMap().get('t3')?.pinned).toBe(true);
    expect(grp?.views).toEqual(['t3', 't1', 't2']);
  });

  it('updateView updates view title and triggers onLayoutChange callback', () => {
    const onLayoutChange = vi.fn();
    const store = new RedDokiaStore({
      views: [{ id: 'doc-1', title: 'Untitled' }],
      layout: {
        contents: { id: 'grp-main', children: ['doc-1'] },
      },
      onLayoutChange,
    });

    store.controller.updateView('doc-1', { title: 'ShaderPass.wgsl' });

    expect(store.getViewsMap().get('doc-1')?.title).toBe('ShaderPass.wgsl');
    expect(onLayoutChange).toHaveBeenCalledTimes(1);
  });

  it('updateView patches badge, icon, and title atomically in a single notification', () => {
    const listener = vi.fn();
    const store = new RedDokiaStore({
      views: [{ id: 'console', title: 'Console', icon: 'Terminal' }],
      layout: {
        contents: { id: 'grp-main', children: ['console'] },
      },
    });
    store.subscribe(listener);

    store.controller.updateView('console', {
      title: 'Build Output',
      icon: 'Layers',
      badge: 7,
    });

    const updated = store.getViewsMap().get('console');
    expect(listener).toHaveBeenCalledTimes(1);
    expect(updated?.title).toBe('Build Output');
    expect(updated?.icon).toBe('Layers');
    expect(updated?.badge).toBe(7);
  });

  it('closeOtherViews keeps only the target view and pinned/non-closable views in the group', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'pinned-v', title: 'Pinned', pinned: true },
        { id: 'locked-v', title: 'Locked', closable: false },
        { id: 'target-v', title: 'Target' },
        { id: 'other-1', title: 'Other 1' },
        { id: 'other-2', title: 'Other 2' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['pinned-v', 'locked-v', 'target-v', 'other-1', 'other-2'],
          activeViewId: 'target-v',
        },
      },
    });

    store.controller.closeOtherViews('grp-main', 'target-v');

    const grp = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(grp?.views).toEqual(['pinned-v', 'locked-v', 'target-v']);
  });

  it('closeViewsToRight closes only closable unpinned tabs located after the target tab index', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'left-v', title: 'Left' },
        { id: 'pivot-v', title: 'Pivot' },
        { id: 'right-closable', title: 'Right Closable' },
        { id: 'right-locked', title: 'Right Locked', closable: false },
        { id: 'right-closable-2', title: 'Right Closable 2' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: [
            'left-v',
            'pivot-v',
            'right-closable',
            'right-locked',
            'right-closable-2',
          ],
          activeViewId: 'pivot-v',
        },
      },
    });

    store.controller.closeViewsToRight('grp-main', 'pivot-v');

    const grp = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(grp?.views).toEqual(['left-v', 'pivot-v', 'right-locked']);
  });

  it('closeSavedViews closes only tabs where dirty is falsy and closable is not false', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'saved-1', title: 'Saved 1', dirty: false },
        { id: 'dirty-v', title: 'Dirty', dirty: true },
        { id: 'non-closable', title: 'Non-Closable', closable: false },
        { id: 'saved-2', title: 'Saved 2' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['saved-1', 'dirty-v', 'non-closable', 'saved-2'],
        },
      },
    });

    store.controller.closeSavedViews('grp-main');

    const grp = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(grp?.views).toEqual(['dirty-v', 'non-closable']);
  });

  it('toggleMaximizeGroup sets maximizedGroupId on first call and clears it to null on second call', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'v1', title: 'V1' },
        { id: 'v2', title: 'V2' },
      ],
      layout: {
        type: 'row',
        children: [
          { id: 'grp-left', children: ['v1'] },
          { id: 'grp-right', children: ['v2'] },
        ],
      },
    });

    store.controller.toggleMaximizeGroup('grp-left');
    expect(store.controller.getLayoutState().maximizedGroupId).toBe('grp-left');

    store.controller.toggleMaximizeGroup('grp-left');
    expect(store.controller.getLayoutState().maximizedGroupId).toBeNull();
  });

  it('moveViewToEdgeSlot moves a grid view into the target 6-slot EdgeBar and activates it', () => {
    const store = new RedDokiaStore({
      views: [
        { id: 'editor', title: 'Editor' },
        { id: 'inspector', title: 'Inspector' },
      ],
      layout: {
        contents: {
          id: 'grp-main',
          children: ['editor', 'inspector'],
          activeViewId: 'editor',
        },
      },
    });

    store.controller.moveViewToEdgeSlot('inspector', 'right-bottom');

    const rightBottom = store.getEdgeGroups().rightBottomEdgeBar;
    const mainGrp = findGroupByIdInTree(
      store.controller.getLayoutState().rootGrid,
      'grp-main'
    );
    expect(mainGrp?.views).toEqual(['editor']);
    expect(rightBottom?.views).toContain('inspector');
    expect(rightBottom?.activeViewId).toBe('inspector');
    expect(rightBottom?.collapsed).toBe(false);
  });
});

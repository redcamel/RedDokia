import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { removeViewFromPopoutWindows } from '../../hooks/useFloatingAndPopoutActions';
import { pruneClosedDynamicViews } from '../snapshotSerializer';
import { compileLayoutSchema } from '../treeOps';
import { TabContextMenu } from '../../components/TabContextMenu';
import type {
  RedDokiaController,
  RedDokiaLayoutSchema,
  RedDokiaPopoutWindow
} from '../../types';

describe('Phase 10 (SPEC 65): Multi-Tab Popout Lifecycle, Dynamic View GC Protection & Floating Context Menu', () => {
  it('removes only the target tab from a multi-tab popout window while preserving sibling tabs and window id', () => {
    const initialPopouts: RedDokiaPopoutWindow[] = [
      {
        id: 'popout-grp-1',
        viewId: 'v1',
        views: ['v1', 'v2', 'v3'],
        width: 720,
        height: 520
      }
    ];

    // Case 1: Removing inactive tab 'v2' keeps 'v1' active and preserves 'v1', 'v3', and id
    const afterRemoveInactive = removeViewFromPopoutWindows(
      initialPopouts,
      'v2',
      ['v3', 'v1']
    );
    expect(afterRemoveInactive.length).toBe(1);
    expect(afterRemoveInactive[0].id).toBe('popout-grp-1');
    expect(afterRemoveInactive[0].viewId).toBe('v1');
    expect(afterRemoveInactive[0].views).toEqual(['v1', 'v3']);

    // Case 2: Removing active first tab 'v1' promotes MRU tab 'v3' and keeps window id 'popout-grp-1'
    const afterRemoveActive = removeViewFromPopoutWindows(
      afterRemoveInactive,
      'v1',
      ['v3']
    );
    expect(afterRemoveActive.length).toBe(1);
    expect(afterRemoveActive[0].id).toBe('popout-grp-1');
    expect(afterRemoveActive[0].viewId).toBe('v3');
    expect(afterRemoveActive[0].views).toEqual(['v3']);

    // Case 3: Removing the last remaining tab 'v3' removes the popout window entry
    const afterRemoveLast = removeViewFromPopoutWindows(
      afterRemoveActive,
      'v3'
    );
    expect(afterRemoveLast.length).toBe(0);
  });

  it('protects popped-out dynamic runtimeViews from being garbage-collected when closing another tab', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, views: ['base_1'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const cleanedUpIds: string[] = [];

    const pruned = pruneClosedDynamicViews(
      rootGrid,
      {
        dyn_popped_out: {
          templateId: 'base_1',
          title: 'Popped Out Dynamic View'
        },
        dyn_truly_closed: {
          templateId: 'base_1',
          title: 'Closed Dynamic View'
        }
      },
      undefined,
      { base_1: { id: 'base_1', title: 'Base 1' } },
      vId => cleanedUpIds.push(vId),
      ['dyn_popped_out']
    );

    expect(pruned).toBeDefined();
    expect(pruned?.dyn_popped_out).toBeDefined();
    expect(pruned?.dyn_truly_closed).toBeUndefined();
    expect(cleanedUpIds).toEqual(['dyn_truly_closed']);
  });

  it('renders accurate floating vs grid actions in TabContextMenu regardless of custom groupId naming', () => {
    const noop = () => {};
    const mockController = {
      openView: noop,
      floatView: noop,
      floatGroup: noop,
      redockFloatingGroup: noop,
      popoutView: noop,
      popoutGroup: noop
    } as unknown as RedDokiaController;

    // Custom floating group ID that does NOT start with 'float-'
    const floatingMenuHtml = renderToString(
      React.createElement(TabContextMenu, {
        menu: {
          x: 100,
          y: 100,
          viewId: 'v1',
          groupId: 'custom_detached_inspector'
        },
        views: {
          v1: { id: 'v1', title: 'View 1' },
          v2: { id: 'v2', title: 'View 2' }
        },
        controller: mockController,
        onCloseMenu: noop,
        togglePinView: noop,
        closeViewById: noop,
        closeOtherViewsInGroup: noop,
        quickSplitGroup: noop,
        toggleMaximizeGroup: noop,
        isFloatingGroup: true,
        groupTabCount: 2
      })
    );

    expect(floatingMenuHtml).toContain('Re-dock');
    expect(floatingMenuHtml).toContain('Re-dock All');
    expect(floatingMenuHtml).toContain('Pop-out Group');
    expect(floatingMenuHtml).toContain('그룹 최대화 / 복원');

    // Multi-tab grid group menu
    const gridMenuHtml = renderToString(
      React.createElement(TabContextMenu, {
        menu: {
          x: 100,
          y: 100,
          viewId: 'v1',
          groupId: 'grid_editor_1'
        },
        views: {
          v1: { id: 'v1', title: 'View 1' },
          v2: { id: 'v2', title: 'View 2' }
        },
        controller: mockController,
        onCloseMenu: noop,
        togglePinView: noop,
        closeViewById: noop,
        closeOtherViewsInGroup: noop,
        quickSplitGroup: noop,
        toggleMaximizeGroup: noop,
        isFloatingGroup: false,
        groupTabCount: 2
      })
    );

    expect(gridMenuHtml).toContain('Float Group');
    expect(gridMenuHtml).toContain('Pop-out Group');
  });
});

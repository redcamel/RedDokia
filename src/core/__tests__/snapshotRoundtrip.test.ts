import { describe, expect, it } from 'vitest';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
  pruneClosedDynamicViews
} from '../snapshotSerializer';
import { compileLayoutSchema } from '../treeOps';
import type {
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaViewSpec
} from '../../types';

const baseViews: Record<string, RedDokiaViewSpec> = {
  explorer: { id: 'explorer', title: 'Explorer' },
  shaderTemplate: { id: 'shaderTemplate', title: 'Shader Template' },
  console: { id: 'console', title: 'Console' }
};

const createFallbackTree = () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'row',
    children: [
      { id: 'group-left', views: ['explorer'], edgeSlot: 'left-top' },
      { id: 'group-editor-1', views: ['shaderTemplate'], centerStage: true }
    ]
  };
  return compileLayoutSchema(schema);
};

describe('snapshotSerializer (SPEC 15, SPEC 19, SPEC 22: Full-State Roundtrip)', () => {
  it('losslessly serializes and restores rootGrid, floatingGroups, runtimeViews, wsTheme, and edgeBars', () => {
    const rootGrid = compileLayoutSchema({
      type: 'row',
      children: [
        { id: 'group-left', views: ['explorer'], edgeSlot: 'left-top' },
        {
          id: 'group-editor-1',
          views: ['shaderTemplate', 'dyn-shader-1'],
          activeViewId: 'dyn-shader-1',
          centerStage: true
        }
      ]
    });

    const initialState: RedDokiaLayoutState = {
      version: '2',
      wsTheme: 'ws-light',
      edgeBars: { left: true, right: false, bottom: true },
      statusBarVisible: false,
      activeGroupId: 'float-1',
      maximizedGroupId: null,
      rootGrid,
      floatingGroups: [
        {
          id: 'float-1',
          top: 80,
          left: 120,
          width: 480,
          height: 360,
          views: ['console', 'dyn-shader-2'],
          activeViewId: 'dyn-shader-2',
          zOrder: 3
        }
      ],
      runtimeViews: {
        'dyn-shader-1': {
          templateId: 'shaderTemplate',
          title: 'PBR Fragment.wgsl',
          dirty: true,
          params: { pass: 'forward' }
        },
        'dyn-shader-2': {
          templateId: 'shaderTemplate',
          title: 'Bloom Compute.wgsl',
          pinned: true,
          params: { pass: 'post' }
        }
      }
    };

    const json = createSerializedSnapshotJson(initialState, '2');
    const restored = parseAndReconcileSnapshot(json, {
      storageVersion: '2',
      requireVersionMatch: true,
      baseViews,
      fallbackTreeFactory: createFallbackTree,
      defaultThemeId: 'ws-islands',
      showStatusBar: true,
      defaultActiveGroupId: 'group-editor-1'
    });

    expect(restored).not.toBeNull();
    if (restored) {
      expect(restored.wsTheme).toBe('ws-light');
      expect(restored.edgeBars).toEqual({ left: true, right: false, bottom: true });
      expect(restored.statusBarVisible).toBe(false);
      expect(restored.activeGroupId).toBe('float-1');
      expect(restored.floatingGroups?.length).toBe(1);
      expect(restored.floatingGroups?.[0].views).toEqual([
        'console',
        'dyn-shader-2'
      ]);
      expect(restored.runtimeViews?.['dyn-shader-1']?.title).toBe(
        'PBR Fragment.wgsl'
      );
      expect(restored.runtimeViews?.['dyn-shader-2']?.params).toEqual({
        pass: 'post'
      });
    }
  });

  it('prunes orphan runtime views that have no valid template and are not in baseViews', () => {
    const rootGrid = compileLayoutSchema({
      type: 'row',
      children: [
        {
          id: 'group-editor-1',
          views: ['shaderTemplate', 'orphan-view'],
          centerStage: true
        }
      ]
    });

    const snapshot = {
      __reddokiaSnapshot: true,
      version: '1',
      wsTheme: 'ws-islands',
      edgeBars: { left: true, right: true, bottom: true },
      statusBarVisible: true,
      activeGroupId: 'group-editor-1',
      rootGrid,
      runtimeViews: {
        'orphan-view': {
          templateId: 'non-existent-template',
          title: 'Invalid'
        }
      }
    };

    const restored = parseAndReconcileSnapshot(snapshot, {
      storageVersion: '1',
      requireVersionMatch: false,
      baseViews,
      fallbackTreeFactory: createFallbackTree,
      defaultThemeId: 'ws-islands',
      showStatusBar: true,
      defaultActiveGroupId: 'group-editor-1'
    });

    expect(restored).not.toBeNull();
    if (restored) {
      expect(restored.runtimeViews).toBeUndefined();
      const center = restored.rootGrid.children[0];
      if (center.type === 'group') {
        expect(center.views).toEqual(['shaderTemplate']);
      }
    }
  });

  it('rejects snapshots when requireVersionMatch is true and storageVersion differs', () => {
    const rootGrid = createFallbackTree();
    const snapshot = {
      __reddokiaSnapshot: true,
      version: '1',
      wsTheme: 'ws-islands',
      edgeBars: { left: true, right: true, bottom: true },
      statusBarVisible: true,
      activeGroupId: 'group-editor-1',
      rootGrid
    };

    const restored = parseAndReconcileSnapshot(JSON.stringify(snapshot), {
      storageVersion: '2',
      requireVersionMatch: true,
      baseViews,
      fallbackTreeFactory: createFallbackTree,
      defaultThemeId: 'ws-islands',
      showStatusBar: true,
      defaultActiveGroupId: 'group-editor-1'
    });

    expect(restored).toBeNull();
  });

  it('prunes closed dynamic views cleanly while keeping open dynamic views', () => {
    const rootGrid = createFallbackTree();
    const cleanedIds: string[] = [];
    const nextRuntime = pruneClosedDynamicViews(
      rootGrid,
      {
        explorer: { dirty: true },
        'closed-dyn-1': { templateId: 'shaderTemplate', title: 'Closed' },
        'floating-dyn-2': { templateId: 'shaderTemplate', title: 'Floating' }
      },
      [
        {
          id: 'float-1',
          top: 0,
          left: 0,
          width: 300,
          height: 200,
          views: ['floating-dyn-2'],
          activeViewId: 'floating-dyn-2',
          zOrder: 1
        }
      ],
      baseViews,
      id => cleanedIds.push(id)
    );

    expect(cleanedIds).toEqual(['closed-dyn-1']);
    expect(nextRuntime).toBeDefined();
    expect(nextRuntime?.['explorer']).toBeDefined();
    expect(nextRuntime?.['floating-dyn-2']).toBeDefined();
    expect(nextRuntime?.['closed-dyn-1']).toBeUndefined();
  });
});

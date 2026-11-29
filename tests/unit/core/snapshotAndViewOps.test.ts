import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
  openViewInContentsGroupInTree
} from '../../../src/core/treeOps';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot
} from '../../../src/core/snapshotSerializer';
import type { RedDokiaLayoutSchema, RedDokiaLayoutState } from '../../../src/core/types';

const TEST_SCHEMA: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    id: 'group-left',
    size: 250,
    children: ['explorer'],
    activeViewId: 'explorer'
  },
  contents: {
    id: 'group-contents-1',
    size: 600,
    children: ['main.ts', 'preview-1.ts'],
    activeViewId: 'preview-1.ts'
  },
  rightTopEdgeBar: {
    id: 'group-right',
    size: 250,
    children: ['inspector'],
    activeViewId: 'inspector'
  }
};

describe('& Phase-2 Features', () => {
  it('appends and activates a new view in the target contents group', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);

    const res = openViewInContentsGroupInTree(
      root,
      'preview-2.ts',
      undefined,
      'group-contents-1'
    );

    expect(res.activeGroupId).toBe('group-contents-1');
    const editorGroup = res.rootGrid.children[1];
    expect(editorGroup.type).toBe('group');
    if (editorGroup.type === 'group') {
      expect(editorGroup.views).toEqual(['main.ts', 'preview-1.ts', 'preview-2.ts']);
      expect(editorGroup.activeViewId).toBe('preview-2.ts');
    }
  });

  it('preserves title metadata across snapshot serialization', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const state: RedDokiaLayoutState = {
      themeId: 'dark',
      edgeBars: { left: true, right: true },
      activeGroupId: 'group-contents-1',
      maximizedGroupId: null,
      rootGrid: root,
      runtimeViews: {
        'main.ts': { title: 'Renamed.ts' }
      }
    };

    const json = createSerializedSnapshotJson(state, '1');
    const restored = parseAndReconcileSnapshot(json, {
      baseViews: {
        explorer: { id: 'explorer', title: 'Explorer' },
        'main.ts': { id: 'main.ts', title: 'main.ts' },
        'preview-1.ts': { id: 'preview-1.ts', title: 'preview-1.ts' },
        inspector: { id: 'inspector', title: 'Inspector' }
      },
      fallbackTreeFactory: () => root,
      defaultThemeId: 'dark',
      defaultActiveGroupId: 'group-contents-1'
    });

    expect(restored).not.toBeNull();
    expect(restored?.runtimeViews?.['main.ts']?.title).toBe('Renamed.ts');
  });
});

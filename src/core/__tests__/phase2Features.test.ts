import { describe, expect, it } from 'vitest';
import {
  compileLayoutSchema,
  openViewInDocumentGroupInTree
} from '../treeOps';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot
} from '../snapshotSerializer';
import type { RedDokiaLayoutSchema, RedDokiaLayoutState } from '../types';

const TEST_SCHEMA: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    id: 'group-left',
    size: 250,
    children: ['explorer'],
    activeViewId: 'explorer'
  },
  contents: {
    id: 'group-editor-1',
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
  it('replaces an existing preview tab in-place when opening another preview view', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const previewSet = new Set<string>(['preview-1.ts']);

    const res = openViewInDocumentGroupInTree(
      root,
      'preview-2.ts',
      undefined,
      'group-editor-1',
      previewSet
    );

    expect(res.replacedViewId).toBe('preview-1.ts');
    const editorGroup = res.rootGrid.children[1];
    expect(editorGroup.type).toBe('group');
    if (editorGroup.type === 'group') {
      expect(editorGroup.views).toEqual(['main.ts', 'preview-2.ts']);
      expect(editorGroup.activeViewId).toBe('preview-2.ts');
    }
  });

  it('preserves preview/title metadata across snapshot serialization', () => {
    const root = compileLayoutSchema(TEST_SCHEMA);
    const state: RedDokiaLayoutState = {
      themeId: 'dark',
      edgeBars: { left: true, right: true },
      statusBarVisible: true,
      activeGroupId: 'group-editor-1',
      maximizedGroupId: null,
      rootGrid: root,
      runtimeViews: {
        'main.ts': { title: 'Renamed.ts', preview: false }
      }
    };

    const json = createSerializedSnapshotJson(state, '1');
    const restored = parseAndReconcileSnapshot(json, {
      storageVersion: '1',
      requireVersionMatch: true,
      baseViews: {
        explorer: { id: 'explorer', title: 'Explorer' },
        'main.ts': { id: 'main.ts', title: 'main.ts' },
        'preview-1.ts': { id: 'preview-1.ts', title: 'preview-1.ts' },
        inspector: { id: 'inspector', title: 'Inspector' }
      },
      fallbackTreeFactory: () => root,
      defaultThemeId: 'dark',
      showStatusBar: true,
      defaultActiveGroupId: 'group-editor-1'
    });

    expect(restored).not.toBeNull();
    expect(restored?.runtimeViews?.['main.ts']?.title).toBe('Renamed.ts');
  });
});

import { describe, expect, it } from 'vitest';
import {
  closeViewByIdInTree,
  compileLayoutSchema,
  dockViewToTargetInTree,
  reconcileRestoredTree,
  reorderGroupViewInTree,
} from '../../../src/core/treeOps';
import type { RedDokiaLayoutSchema } from '../../../src/core/types';

const createDefaultTree = () => {
  const schema: RedDokiaLayoutSchema = {
    leftTopEdgeBar: {
      id: 'group-left',
      children: ['explorer']
    },
    contents: {
      id: 'group-contents-1',
      children: ['pin1', 'doc1', 'doc2']
    }
  };
  return compileLayoutSchema(schema);
};

describe('treeOps (Core Layout Tree Operations)', () => {
  it('preserves Protected ContentsStage (isContentsRootGroup) even when all its views are closed', () => {
    let tree = createDefaultTree();
    tree = closeViewByIdInTree(tree, 'pin1', createDefaultTree);
    tree = closeViewByIdInTree(tree, 'doc1', createDefaultTree);
    tree = closeViewByIdInTree(tree, 'doc2', createDefaultTree);

    const centerGroup = tree.children.find(
      c => c.type === 'group' && c.id === 'group-contents-1'
    );
    expect(centerGroup).toBeDefined();
    if (centerGroup && centerGroup.type === 'group') {
      expect(centerGroup.views).toEqual([]);
      expect(centerGroup.isContentsRootGroup).toBe(true);
    }
  });

  it('enforces pinned vs unpinned tab ordering in reorderGroupViewInTree', () => {
    const tree = createDefaultTree();
    const pinnedSet = new Set(['pin1']);

    const reordered = reorderGroupViewInTree(
      tree,
      'group-contents-1',
      'doc2',
      0,
      createDefaultTree,
      pinnedSet
    );

    const centerGroup = reordered.children.find(
      c => c.type === 'group' && c.id === 'group-contents-1'
    );
    expect(centerGroup?.type).toBe('group');
    if (centerGroup && centerGroup.type === 'group') {
      expect(centerGroup.views).toEqual(['pin1', 'doc2', 'doc1']);
    }
  });

  it('splits a target group when docking a view to left/right/top/bottom', () => {
    const tree = createDefaultTree();
    const res = dockViewToTargetInTree(
      tree,
      'doc2',
      'group-contents-1',
      'right',
      createDefaultTree
    );

    expect(res.activeGroupId).toBeTruthy();

    const json = JSON.stringify(res.rootGrid);
    expect(json).toContain('doc2');
  });

  it('prunes deleted views and normalizes tree via reconcileRestoredTree', () => {
    const tree = createDefaultTree();
    const validViewIds = new Set(['explorer', 'doc1']); 
    const reconciled = reconcileRestoredTree(
      tree,
      validViewIds,
      createDefaultTree
    );

    const centerGroup = reconciled.children.find(
      c => c.type === 'group' && c.id === 'group-contents-1'
    );
    if (centerGroup && centerGroup.type === 'group') {
      expect(centerGroup.views).toEqual(['doc1']);
      expect(centerGroup.activeViewId).toBe('doc1');
    }
  });
});

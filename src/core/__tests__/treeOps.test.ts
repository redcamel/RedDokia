import { describe, expect, it } from 'vitest';
import {
  closeViewByIdInTree,
  compileLayoutSchema,
  dockViewToTargetInTree,
  reconcileRestoredTree,
  reorderGroupViewInTree,
  swapGroupsInTree
} from '../treeOps';
import type { RedDokiaLayoutSchema } from '../types';

const createDefaultTree = () => {
  const schema: RedDokiaLayoutSchema = {
    type: 'split',
    orientation: 'horizontal',
    children: [
      {
        type: 'group',
        id: 'group-left',
        views: ['explorer'],
        edgeSlot: 'left-top'
      },
      {
        type: 'group',
        id: 'group-editor-1',
        views: ['pin1', 'doc1', 'doc2'],
        isContentsRootGroup: true
      }
    ]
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
      c => c.type === 'group' && c.id === 'group-editor-1'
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
      'group-editor-1',
      'doc2',
      0,
      createDefaultTree,
      pinnedSet
    );

    const centerGroup = reordered.children.find(
      c => c.type === 'group' && c.id === 'group-editor-1'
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
      'group-editor-1',
      'right',
      'document',
      createDefaultTree
    );

    expect(res.activeGroupId).toBeTruthy();

    const json = JSON.stringify(res.rootGrid);
    expect(json).toContain('doc2');
  });

  it('swaps two groups cleanly via swapGroupsInTree while preserving slot identity', () => {
    const tree = createDefaultTree();
    const swapped = swapGroupsInTree(tree, 'group-left', 'group-editor-1');

    const first = swapped.children[0];
    const second = swapped.children[1];
    expect(first.id).toBe('group-left');
    expect(second.id).toBe('group-editor-1');
    if (first.type === 'group' && second.type === 'group') {
      expect(first.views).toEqual(['pin1', 'doc1', 'doc2']);
      expect(second.views).toEqual(['explorer']);
    }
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
      c => c.type === 'group' && c.id === 'group-editor-1'
    );
    if (centerGroup && centerGroup.type === 'group') {
      expect(centerGroup.views).toEqual(['doc1']);
      expect(centerGroup.activeViewId).toBe('doc1');
    }
  });
});

import { describe, expect, it } from 'vitest';
import {
  closeViewByIdInTree,
  compileLayoutSchema,
  dockViewToTargetInTree,
  normalizeTree,
  reorderGroupViewInTree
} from '../../../src/core/treeOps';
import type {
  RedDokiaGroupNode,
  RedDokiaLayoutNode,
  RedDokiaSplitNode
} from '../../../src/core/types';

function findGroupById(
  node: RedDokiaLayoutNode,
  groupId: string
): RedDokiaGroupNode | null {
  if (node.type === 'group') {
    return node.id === groupId ? node : null;
  }
  for (let i = 0; i < node.children.length; i++) {
    const found = findGroupById(node.children[i], groupId);
    if (found) return found;
  }
  return null;
}

function collectAllGroups(
  node: RedDokiaLayoutNode,
  acc: RedDokiaGroupNode[] = []
): RedDokiaGroupNode[] {
  if (node.type === 'group') {
    acc.push(node);
  } else {
    for (let i = 0; i < node.children.length; i++) {
      collectAllGroups(node.children[i], acc);
    }
  }
  return acc;
}

describe('treeOps (atomic)', () => {
  it('places newly pinned tab immediately after existing pinned tabs, before unpinned tabs', () => {
    const tree = compileLayoutSchema({
      contents: {
        id: 'group-contents-1',
        children: ['pin1', 'doc1', 'doc2']
      }
    });
    const nextPinned = new Set(['pin1', 'doc2']);

    const updated = reorderGroupViewInTree(
      tree,
      'group-contents-1',
      'doc2',
      Number.MAX_SAFE_INTEGER,
      undefined,
      nextPinned
    );

    const group = findGroupById(updated, 'group-contents-1');
    expect(group?.views).toEqual(['pin1', 'doc2', 'doc1']);
  });

  it('moves unpinned tab after the last pinned tab when unpinning', () => {
    const tree = compileLayoutSchema({
      contents: {
        id: 'group-contents-1',
        children: ['pin1', 'pin2', 'doc1']
      }
    });
    const remainingPinned = new Set(['pin2']);

    const updated = reorderGroupViewInTree(
      tree,
      'group-contents-1',
      'pin1',
      0,
      undefined,
      remainingPinned
    );

    const group = findGroupById(updated, 'group-contents-1');
    expect(group?.views).toEqual(['pin2', 'pin1', 'doc1']);
  });

  it('prevents reordering an unpinned tab to an index before a pinned tab', () => {
    const tree = compileLayoutSchema({
      contents: {
        id: 'group-contents-1',
        children: ['pin1', 'pin2', 'doc1', 'doc2']
      }
    });
    const pinnedSet = new Set(['pin1', 'pin2']);

    const updated = reorderGroupViewInTree(
      tree,
      'group-contents-1',
      'doc2',
      0,
      undefined,
      pinnedSet
    );

    const group = findGroupById(updated, 'group-contents-1');
    expect(group?.views).toEqual(['pin1', 'pin2', 'doc2', 'doc1']);
  });

  it('prevents reordering a pinned tab to an index after an unpinned tab', () => {
    const tree = compileLayoutSchema({
      contents: {
        id: 'group-contents-1',
        children: ['pin1', 'pin2', 'doc1', 'doc2']
      }
    });
    const pinnedSet = new Set(['pin1', 'pin2']);

    const updated = reorderGroupViewInTree(
      tree,
      'group-contents-1',
      'pin1',
      3,
      undefined,
      pinnedSet
    );

    const group = findGroupById(updated, 'group-contents-1');
    expect(group?.views).toEqual(['pin2', 'pin1', 'doc1', 'doc2']);
  });

  it('unwraps a split node with only 1 remaining child into its parent split', () => {
    const rawTree: RedDokiaSplitNode = {
      id: 'root-split',
      type: 'split',
      orientation: 'horizontal',
      size: 1000,
      children: [
        {
          id: 'g-left',
          type: 'group',
          size: 400,
          isContentsRootGroup: true,
          emptyBehavior: 'keep',
          views: ['v1'],
          activeViewId: 'v1'
        },
        {
          id: 'split-redundant',
          type: 'split',
          orientation: 'vertical',
          size: 600,
          children: [
            {
              id: 'g-only-child',
              type: 'group',
              size: 300,
              emptyBehavior: 'prune',
              views: ['v2'],
              activeViewId: 'v2'
            }
          ]
        }
      ]
    };

    const normalized = normalizeTree(rawTree, true) as RedDokiaSplitNode;

    expect(normalized.children).toHaveLength(2);
    expect(normalized.children[1].type).toBe('group');
    expect(normalized.children[1].id).toBe('g-only-child');
    expect(normalized.children[1].size).toBe(600);
  });

  it('never prunes the protected contents root group even when views array becomes empty', () => {
    const tree = compileLayoutSchema({
      leftTopEdgeBar: { id: 'group-left-top', children: ['explorer'] },
      contents: { id: 'group-contents-1', children: ['doc1'] }
    });

    const updated = closeViewByIdInTree(tree, 'doc1');
    const contentsGroup = findGroupById(updated, 'group-contents-1');

    expect(contentsGroup).not.toBeNull();
    expect(contentsGroup?.views).toEqual([]);
    expect(contentsGroup?.activeViewId).toBeNull();
    expect(contentsGroup?.isContentsRootGroup).toBe(true);
    expect(contentsGroup?.collapsed).toBe(false);
  });

  it('prunes a non-root split group as soon as its last view is removed', () => {
    const baseTree = compileLayoutSchema({
      contents: { id: 'group-contents-1', children: ['doc1', 'doc2'] }
    });
    const splitRes = dockViewToTargetInTree(
      baseTree,
      'doc2',
      'group-contents-1',
      'right'
    );
    const secondaryGroupId = splitRes.activeGroupId;
    expect(findGroupById(splitRes.rootGrid, secondaryGroupId)).not.toBeNull();

    const afterClose = closeViewByIdInTree(splitRes.rootGrid, 'doc2');

    expect(findGroupById(afterClose, secondaryGroupId)).toBeNull();
    expect(findGroupById(afterClose, 'group-contents-1')?.views).toEqual(['doc1']);
  });

  it('removes view from its previous group when docking into a new split target (single-instance invariant)', () => {
    const tree = compileLayoutSchema({
      type: 'row',
      children: [
        { id: 'g1', children: ['v1', 'v2'] },
        { id: 'g2', children: ['v3'] }
      ]
    });

    const res = dockViewToTargetInTree(tree, 'v2', 'g2', 'right');
    const allGroups = collectAllGroups(res.rootGrid);
    const occurrences = allGroups.reduce(
      (count, g) => count + g.views.filter((v) => v === 'v2').length,
      0
    );

    expect(occurrences).toBe(1);
    expect(findGroupById(res.rootGrid, 'g1')?.views).toEqual(['v1']);
    expect(findGroupById(res.rootGrid, res.activeGroupId)?.views).toEqual(['v2']);
  });
});

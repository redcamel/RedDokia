import { describe, expect, it } from 'vitest';
import {
  isStructuralLayoutChange,
  LayoutHistoryManager
} from '../layoutHistory';
import { compileLayoutSchema, toggleNodeCollapseInTree } from '../treeOps';
import type { RedDokiaLayoutState } from '../../types';

function createBaseState(): RedDokiaLayoutState {
  const rootGrid = compileLayoutSchema({
    type: 'row',
    children: [
      {
        type: 'group',
        id: 'group-left',
        edgeSlot: 'left-top',
        views: ['explorer']
      },
      {
        type: 'group',
        id: 'group-editor-1',
        isCenterRootGroup: true,
        views: ['doc-1', 'doc-2']
      }
    ]
  });

  return {
    version: '1',
    themeId: 'dark',
    edgeBars: { left: true, right: true, bottom: true },
    statusBarVisible: true,
    activeGroupId: 'group-editor-1',
    maximizedGroupId: null,
    rootGrid
  };
}

describe('LayoutHistoryManager', () => {
  it('pushes snapshots and performs undo and redo accurately', () => {
    const history = new LayoutHistoryManager(5);
    const state1 = createBaseState();

    history.push(state1);
    const state2: RedDokiaLayoutState = {
      ...state1,
      rootGrid: toggleNodeCollapseInTree(state1.rootGrid, 'group-left')
    };

    expect(history.canUndo()).toBe(true);
    expect(history.canRedo()).toBe(false);

    const undone = history.undo(state2);
    expect(undone).not.toBeNull();
    expect(history.canUndo()).toBe(false);
    expect(history.canRedo()).toBe(true);

    const leftAfterUndo = undone!.rootGrid.children[0];
    expect(leftAfterUndo.collapsed).toBe(false);

    const redone = history.redo(undone!);
    expect(redone).not.toBeNull();
    expect(history.canUndo()).toBe(true);
    expect(history.canRedo()).toBe(false);

    const leftAfterRedo = redone!.rootGrid.children[0];
    expect(leftAfterRedo.collapsed).toBe(true);
  });

  it('caps history stack at maxEntries and clears redo stack on new push', () => {
    const history = new LayoutHistoryManager(3);
    const base = createBaseState();

    history.push({ ...base, maximizedGroupId: 'step-1' });
    history.push({ ...base, maximizedGroupId: 'step-2' });
    history.push({ ...base, maximizedGroupId: 'step-3' });
    history.push({ ...base, maximizedGroupId: 'step-4' });

    const prev = history.undo({ ...base, maximizedGroupId: 'step-5' });
    expect(prev?.maximizedGroupId).toBe('step-4');
    expect(history.canRedo()).toBe(true);

    history.push(prev!);
    expect(history.canRedo()).toBe(false);
  });

  it('distinguishes structural layout changes from theme-only changes', () => {
    const s1 = createBaseState();
    const sThemeOnly: RedDokiaLayoutState = {
      ...s1,
      themeId: 'light'
    };
    const sMaximized: RedDokiaLayoutState = {
      ...s1,
      maximizedGroupId: 'group-editor-1'
    };

    expect(isStructuralLayoutChange(s1, sThemeOnly)).toBe(false);
    expect(isStructuralLayoutChange(s1, sMaximized)).toBe(true);
  });
});

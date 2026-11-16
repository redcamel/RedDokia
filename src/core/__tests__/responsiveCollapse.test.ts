import { describe, expect, it } from 'vitest';
import {
  type AutoCollapseTarget,
  evaluateResponsiveCollapse
} from '../responsiveCollapse';
import {
  compileLayoutSchema,
  scanEdgeGroups,
  toggleNodeCollapseInTree
} from '../treeOps';

function createStudioTree() {
  return compileLayoutSchema({
    type: 'row',
    children: [
      {
        type: 'group',
        id: 'group-left',
        edgeSlot: 'left-top',
        size: 240,
        views: ['explorer']
      },
      {
        type: 'col',
        size: 600,
        children: [
          {
            type: 'group',
            id: 'group-editor-1',
            isContentsRootGroup: true,
            size: 700,
            views: ['scene']
          },
          {
            type: 'group',
            id: 'group-bottom',
            edgeSlot: 'bottom-left',
            size: 300,
            views: ['console']
          }
        ]
      },
      {
        type: 'group',
        id: 'group-right',
        edgeSlot: 'right-top',
        size: 260,
        views: ['inspector']
      }
    ]
  });
}

describe('evaluateResponsiveCollapse', () => {
  it('auto-collapses right -> left -> bottom by priority and restores with hysteresis', () => {
    let tree = createStudioTree();
    let autoSet = new Set<AutoCollapseTarget>();

    const step1 = evaluateResponsiveCollapse(tree, 760, 700, true, autoSet);
    expect(step1.changed).toBe(true);
    tree = step1.nextRoot;
    autoSet = step1.nextAutoCollapsed;
    expect(autoSet.has('right')).toBe(true);
    expect(scanEdgeGroups(tree).rightVisible).toBe(false);
    expect(scanEdgeGroups(tree).leftVisible).toBe(true);

    const step2 = evaluateResponsiveCollapse(tree, 600, 440, true, autoSet);
    expect(step2.changed).toBe(true);
    tree = step2.nextRoot;
    autoSet = step2.nextAutoCollapsed;
    const scanned2 = scanEdgeGroups(tree);
    expect(scanned2.leftVisible).toBe(false);
    expect(scanned2.bottomLeftEdgeBar?.collapsed).toBe(true);

    const step3 = evaluateResponsiveCollapse(tree, 810, 600, true, autoSet);
    tree = step3.nextRoot;
    autoSet = step3.nextAutoCollapsed;
    const scanned3 = scanEdgeGroups(tree);
    expect(scanned3.leftVisible).toBe(true);
    expect(scanned3.bottomLeftEdgeBar?.collapsed).toBe(false);
    expect(scanned3.rightVisible).toBe(false);

    const step4 = evaluateResponsiveCollapse(tree, 840, 600, true, autoSet);
    tree = step4.nextRoot;
    autoSet = step4.nextAutoCollapsed;
    expect(scanEdgeGroups(tree).rightVisible).toBe(true);
    expect(autoSet.size).toBe(0);
  });

  it('does not auto-open a sidebar that the user manually collapsed before shrinking', () => {
    let tree = createStudioTree();

    tree = toggleNodeCollapseInTree(tree, 'group-right');
    let autoSet = new Set<AutoCollapseTarget>();

    const shrunk = evaluateResponsiveCollapse(tree, 800, 700, true, autoSet);
    tree = shrunk.nextRoot;
    autoSet = shrunk.nextAutoCollapsed;
    expect(autoSet.has('right')).toBe(false);

    const expanded = evaluateResponsiveCollapse(tree, 1280, 700, true, autoSet);
    tree = expanded.nextRoot;
    expect(scanEdgeGroups(tree).rightVisible).toBe(false);
  });
});

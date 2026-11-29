import { describe, expect, it } from 'vitest';
import { reconcilePopoutWindowsWithLayout } from '../../../src/core/interactions/floatingUtils';
import { compileLayoutSchema } from '../../../src/core/treeOps';
import type {
  RedDokiaFloatingGroup,
  RedDokiaLayoutSchema,
  RedDokiaPopoutWindow
} from '../../../src/core/types';

describe('Phase 11: Popout-Layout Reconciliation & Atomic Multi-Tab Dock-Back', () => {
  it('reconciles popoutWindows against rootGrid and floatingGroups when Undo/Import/Preset restores views to main layout', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [{ id: 'g_main', size: 1000, children: ['v_grid_1', 'v_restored'] }]
    };
    const rootGrid = compileLayoutSchema(schema);
    const floatingGroups: RedDokiaFloatingGroup[] = [
      {
        id: 'fg_1',
        top: 50,
        left: 50,
        width: 300,
        height: 200,
        views: ['v_float_restored'],
        activeViewId: 'v_float_restored',
        zOrder: 1
      }
    ];

    const popouts: RedDokiaPopoutWindow[] = [
      {
        id: 'pop-1',
        viewId: 'v_restored',
        views: ['v_restored', 'v_still_popped'],
        width: 600,
        height: 400
      },
      {
        id: 'pop-2',
        viewId: 'v_float_restored',
        views: ['v_float_restored'],
        width: 500,
        height: 360
      }
    ];

    const reconciled = reconcilePopoutWindowsWithLayout(
      popouts,
      { rootGrid, floatingGroups },
      ['v_still_popped']
    );

    expect(reconciled.length).toBe(1);
    expect(reconciled[0].id).toBe('pop-1');
    expect(reconciled[0].viewId).toBe('v_still_popped');
    expect(reconciled[0].views).toEqual(['v_still_popped']);

    const secondPass = reconcilePopoutWindowsWithLayout(
      reconciled,
      { rootGrid, floatingGroups }
    );
    expect(secondPass).toBe(reconciled);
  });
});

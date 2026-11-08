import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RedDokiaWorkbench } from '../../components/RedDokiaWorkbench';
import { compileLayoutSchema } from '../treeOps';
import { solveLayoutGeometry, TAB_HEADER_HEIGHT } from '../geometrySolver';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../hitTester';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../../types';

describe('Phase 8 (SPEC 61): Edge-Case Hardening, Fiber Isolation, Headerless & Locked Groups', () => {
  it('isolates stateful spec.render(props) callbacks inside independent React Fibers (<ViewRenderHost />)', () => {
    const html = renderToString(
      React.createElement(RedDokiaWorkbench, {
        views: [
          {
            id: 'hook_view_1',
            title: 'Stateful Hook View 1',
            eagerMount: true,
            render: () => {
              const [count] = useState(42);
              return React.createElement('div', null, `HookCount1:${count}`);
            }
          },
          {
            id: 'hook_view_2',
            title: 'Stateful Hook View 2',
            eagerMount: true,
            render: () => {
              const [label] = useState('IsolatedFiber');
              return React.createElement('div', null, `HookLabel2:${label}`);
            }
          }
        ],
        defaultLayout: {
          type: 'row',
          children: [
            {
              views: ['hook_view_1', 'hook_view_2'],
              activeView: 'hook_view_1'
            }
          ]
        }
      })
    );

    expect(html).toContain('HookCount1:42');
    expect(html).toContain('HookLabel2:IsolatedFiber');
  });

  it('never blacks out the grid when maximizedGroupId references a floating window ID or non-existent group ID', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        { id: 'grp_left', size: 250, views: ['v_left'] },
        { id: 'grp_center', size: 750, views: ['v_center'] }
      ]
    };
    const root = compileLayoutSchema(schema);
    const floatingGroups: RedDokiaFloatingGroup[] = [
      {
        id: 'float_win_1',
        top: 80,
        left: 120,
        width: 400,
        height: 300,
        views: ['v_float'],
        activeViewId: 'v_float',
        zOrder: 1
      }
    ];

    // Passing a floating group ID ('float_win_1') as maximizedGroupId must fall back to normal grid solving
    const solved = solveLayoutGeometry(
      root,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      'float_win_1',
      0,
      floatingGroups
    );

    expect(solved.groupRects.grp_left.collapsed).toBe(false);
    expect(solved.groupRects.grp_left.width).toBeGreaterThan(100);
    expect(solved.groupRects.grp_center.collapsed).toBe(false);
    expect(solved.groupRects.grp_center.width).toBeGreaterThan(400);
    expect(solved.viewRects.v_center.visible).toBe(true);
    expect(solved.viewRects.v_float.visible).toBe(true);
  });

  it('allocates full 100% group height to the active view when showHeader: false (Headerless Chrome Mode)', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'grp_headerless',
          size: 500,
          showHeader: false,
          views: ['v_canvas']
        },
        {
          id: 'grp_normal',
          size: 500,
          showHeader: true,
          views: ['v_editor']
        }
      ]
    };
    const root = compileLayoutSchema(schema);
    const solved = solveLayoutGeometry(
      root,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0
    );

    // Headerless group view starts at top=0 and gets full 600px height
    expect(solved.viewRects.v_canvas.top).toBe(0);
    expect(solved.viewRects.v_canvas.height).toBe(600);

    // Normal group view starts at top=36 and gets 600 - 36 = 564px height
    expect(solved.viewRects.v_editor.top).toBe(TAB_HEADER_HEIGHT);
    expect(solved.viewRects.v_editor.height).toBe(600 - TAB_HEADER_HEIGHT);
  });

  it('prevents external tab drop onto groups configured with locked: true', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'grp_locked',
          size: 500,
          locked: true,
          views: ['v_locked']
        },
        {
          id: 'grp_unlocked',
          size: 500,
          views: ['v_unlocked']
        }
      ]
    };
    const root = compileLayoutSchema(schema);
    const solved = solveLayoutGeometry(
      root,
      { top: 0, left: 0, width: 1000, height: 600 },
      undefined,
      null,
      0
    );
    const out = createDockHitTargetBuffer();

    // Pointer inside locked group (x=250, y=300) should NOT hit grp_locked
    const hitLocked = hitTestDockTarget(
      250,
      300,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      undefined,
      'grp_unlocked',
      false,
      false
    );
    expect(hitLocked.kind).toBe('none');

    // Pointer inside unlocked group (x=750, y=300) hits grp_unlocked normally
    const hitUnlocked = hitTestDockTarget(
      750,
      300,
      1000,
      600,
      solved.groupRects,
      null,
      out,
      undefined,
      'grp_locked',
      false,
      false
    );
    expect(hitUnlocked.kind).toBe('group-zone');
    expect(hitUnlocked.groupId).toBe('grp_unlocked');
  });
});

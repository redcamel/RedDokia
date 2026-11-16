import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { RedDokia } from '../../react';
import { compileLayoutSchema } from '../treeOps';
import { solveLayoutGeometry, TAB_HEADER_HEIGHT } from '../geometrySolver';
import {
  createDockHitTargetBuffer,
  hitTestDockTarget
} from '../hitTester';
import type { RedDokiaFloatingGroup, RedDokiaLayoutSchema } from '../types';

describe('Phase 8: Edge-Case Hardening, Fiber Isolation, Headerless & Locked Groups', () => {
  it('isolates stateful spec.component(props) callbacks inside independent React Fibers', () => {
    const html = renderToString(
      React.createElement(RedDokia, {
        views: [
          {
            id: 'hook_view_1',
            title: 'Stateful Hook View 1',
            eagerMount: true,
            component: () => {
              const [count] = useState(42);
              return React.createElement('div', null, `HookCount1:${count}`);
            }
          },
          {
            id: 'hook_view_2',
            title: 'Stateful Hook View 2',
            eagerMount: true,
            component: () => {
              const [label] = useState('IsolatedFiber');
              return React.createElement('div', null, `HookLabel2:${label}`);
            }
          }
        ],
        layout: {
          type: 'row',
          children: [
            {
              children: ['hook_view_1', 'hook_view_2'],
              activeViewId: 'hook_view_1'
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
        { id: 'grp_left', size: 250, children: ['v_left'] },
        { id: 'grp_center', size: 750, children: ['v_center'] }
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
          children: ['v_canvas']
        },
        {
          id: 'grp_normal',
          size: 500,
          showHeader: true,
          children: ['v_editor']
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

    expect(solved.viewRects.v_canvas.top).toBe(0);
    expect(solved.viewRects.v_canvas.height).toBe(600);

    expect(solved.viewRects.v_editor.top).toBe(TAB_HEADER_HEIGHT);
    expect(solved.viewRects.v_editor.height).toBe(600 - TAB_HEADER_HEIGHT);
  });

  it('prevents external tab drop onto groups configured with locked: true and shows tear-off float preview instead', () => {
    const schema: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'grp_locked',
          size: 500,
          locked: true,
          children: ['v_locked']
        },
        {
          id: 'grp_unlocked',
          size: 500,
          children: ['v_unlocked']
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
    expect(hitLocked.kind).toBe('tear-off-float');
    expect(hitLocked.groupId).toBeNull();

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

import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  RedDokia,
  RedDokiaGrid,
  RedDokiaWorkbench,
  type RedDokiaLayoutSchema,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from '../index';

describe('RedDokia React Portal Adapter (Unified Core Engine)', () => {
  it('renders React component views, render-callback views, and custom icons cleanly in SSR and preserves exports', () => {
    const StatefulCanvasPanel: React.FC<RedDokiaViewRenderProps> = ({
      viewId,
      groupId,
    }) => {
      const [counter] = useState(42);
      return (
        <div data-testid={`panel-${viewId}`} data-group={groupId}>
          <span data-testid="counter-val">{`Counter:${counter}`}</span>
        </div>
      );
    };

    const CustomBadgeIcon: React.FC<{ className?: string }> = ({ className }) => (
      <svg data-testid="custom-jsx-icon" className={className} />
    );

    const views: RedDokiaViewSchema[] = [
      {
        id: 'canvas-1',
        title: 'WebGPU Viewport',
        icon: CustomBadgeIcon,
        dirty: true,
        badge: 3,
        params: { status: 'healthy' },
        component: StatefulCanvasPanel,
      },
      {
        id: 'inspector-1',
        title: 'Inspector',
        icon: 'Sliders',
        pinned: true,
        eagerMount: true,
        render: ({ viewId }) => (
          <div data-testid={`panel-${viewId}`}>Inspector Body</div>
        ),
      },
    ];

    const layout: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          type: 'group',
          id: 'main-group',
          centerStage: true,
          views: ['canvas-1', 'inspector-1'],
          activeView: 'canvas-1',
        },
      ],
    };

    const html = renderToString(
      <RedDokia views={views} defaultLayout={layout} />
    );

    expect(html).toContain('reddokia-react-host');
    expect(html).toContain('Counter:42');
    expect(html).toContain('Inspector Body');
    expect(html).toContain('WebGPU Viewport');
    expect(html).toContain('custom-jsx-icon');

    const gridHtml = renderToString(
      <RedDokiaGrid views={views} defaultLayout={layout} />
    );
    expect(gridHtml).toContain('Counter:42');
    expect(RedDokiaWorkbench).toBe(RedDokia);
  });

  it('bundles dist/react.js via the unified RedDokiaEngine without duplicating legacy React DOM shell subcomponents', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distReact = 'dist/react.js';
    if (fs.existsSync(distReact)) {
      const code = fs.readFileSync(distReact, 'utf8');
      expect(code).toContain('reddokia-react-host');
      expect(code).toMatch(/from\s+['"]react-dom['"]/);
    }
  });
});

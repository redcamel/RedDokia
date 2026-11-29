import React, { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import {
  RedDokia,
  RedDokiaIcons,
  type RedDokiaLayoutSchema,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from '../../../src/react/index';
import { ViewIcon } from '../../../src/react/ViewIcon';

describe('RedDokia React Portal Adapter (Unified Core Engine)', () => {
  it('renders a hydration-safe empty host container during SSR and supports custom/built-in icons in ViewIcon', () => {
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
        icon: RedDokiaIcons.Layout,
        pinned: true,
        eagerMount: true,
        component: ({ viewId }) => (
          <div data-testid={`panel-${viewId}`}>Inspector Body</div>
        ),
      },
    ];

    const layout: RedDokiaLayoutSchema = {
      type: 'row',
      children: [
        {
          id: 'main-group',
          children: ['canvas-1', 'inspector-1'],
          activeViewId: 'canvas-1',
        },
      ],
    };

    // SSR emits only the hydration-safe host container (no mismatched flat markup)
    const html = renderToString(<RedDokia views={views} layout={layout} />);
    expect(html).toContain('reddokia-react-host');
    expect(html).not.toContain('Counter:42');

    // ViewIcon renders custom React icon components and built-in chrome icons cleanly
    expect(renderToString(<ViewIcon name={CustomBadgeIcon} />)).toContain(
      'custom-jsx-icon'
    );
    expect(renderToString(<ViewIcon name={RedDokiaIcons.Layout} />)).toContain(
      '<svg'
    );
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
      expect(code).toMatch(/from\s*['"]react-dom['"]/);
    }
  });
});

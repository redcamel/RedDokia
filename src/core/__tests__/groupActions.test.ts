import { describe, expect, it, vi } from 'vitest';
import { RedDokia } from '../RedDokiaEngine';
import type { RedDokiaGroupActionsRenderProps } from '../types';

function createMockHost(): HTMLDivElement {
  const host = document.createElement('div');
  Object.defineProperty(host, 'clientWidth', { value: 960, configurable: true });
  Object.defineProperty(host, 'clientHeight', { value: 600, configurable: true });
  host.getBoundingClientRect = () =>
    ({
      top: 0,
      left: 0,
      right: 960,
      bottom: 600,
      width: 960,
      height: 600,
      x: 0,
      y: 0,
      toJSON: () => {},
    }) as DOMRect;
  document.body.appendChild(host);
  return host;
}

describe('Global & per-view groupActions (SPEC 196)', () => {
  it('renders global groupActions by default and swaps to viewSchema.groupActions when switching tabs', () => {
    const host = createMockHost();
    const globalUnmount = vi.fn();
    const perViewUnmount = vi.fn();

    const globalActions = (
      container: HTMLElement,
      ctx: RedDokiaGroupActionsRenderProps
    ) => {
      const btn = document.createElement('button');
      btn.setAttribute('data-action', 'global');
      btn.textContent = ctx.activeViewId || '';
      container.appendChild(btn);
      return {
        update(next: RedDokiaGroupActionsRenderProps) {
          btn.textContent = next.activeViewId || '';
        },
        unmount() {
          globalUnmount();
          btn.remove();
        },
      };
    };

    const perViewActions = (
      container: HTMLElement,
      ctx: RedDokiaGroupActionsRenderProps
    ) => {
      const btn = document.createElement('button');
      btn.setAttribute('data-action', 'per-view');
      btn.textContent = ctx.viewSchema?.title || '';
      container.appendChild(btn);
      return {
        update(next: RedDokiaGroupActionsRenderProps) {
          btn.textContent = next.viewSchema?.title || '';
        },
        unmount() {
          perViewUnmount();
          btn.remove();
        },
      };
    };

    const engine = new RedDokia(host, {
      views: [
        { id: 'global-tab', title: 'Global Tab' },
        {
          id: 'custom-tab',
          title: 'Custom Tab',
          groupActions: perViewActions,
        },
      ],
      layout: {
        contents: ['global-tab', 'custom-tab'],
      },
      groupActions: globalActions,
    });

    // Initially 'global-tab' is active -> globalActions mounted
    expect(host.querySelector('[data-action="global"]')?.textContent).toBe(
      'global-tab'
    );
    expect(host.querySelector('[data-action="per-view"]')).toBeNull();

    // Activate 'custom-tab' -> globalActions unmounted, perViewActions mounted
    engine.openView('custom-tab');
    expect(globalUnmount).toHaveBeenCalledTimes(1);
    expect(host.querySelector('[data-action="global"]')).toBeNull();
    expect(host.querySelector('[data-action="per-view"]')?.textContent).toBe(
      'Custom Tab'
    );

    // Switch back to 'global-tab' -> perViewActions unmounted, globalActions mounted again
    engine.openView('global-tab');
    expect(perViewUnmount).toHaveBeenCalledTimes(1);
    expect(host.querySelector('[data-action="global"]')?.textContent).toBe(
      'global-tab'
    );

    engine.destroy();
    host.remove();
  });

  it('inherits viewSchema.groupActions onto dynamic tabs spawned via templateId even without global groupActions', () => {
    const host = createMockHost();

    const templateActions = (
      container: HTMLElement,
      ctx: RedDokiaGroupActionsRenderProps
    ) => {
      const btn = document.createElement('button');
      btn.setAttribute('data-action', 'template');
      btn.textContent = ctx.viewSchema?.title || '';
      container.appendChild(btn);
      return () => btn.remove();
    };

    const engine = new RedDokia(host, {
      views: [
        { id: 'plain-tab', title: 'Plain Tab' },
        {
          id: 'doc-template',
          title: 'Doc Template',
          groupActions: templateActions,
        },
      ],
      layout: {
        contents: ['plain-tab'],
      },
    });

    // No global groupActions and plain-tab has none -> no custom actions rendered
    expect(host.querySelector('[data-action="template"]')).toBeNull();

    // Spawn dynamic view from doc-template -> inherits templateActions
    engine.openView('doc-1', {
      templateId: 'doc-template',
      title: 'Notes.md',
    });
    expect(host.querySelector('[data-action="template"]')?.textContent).toBe(
      'Notes.md'
    );

    // Switch back to plain-tab -> custom actions cleared
    engine.openView('plain-tab');
    expect(host.querySelector('[data-action="template"]')).toBeNull();

    engine.destroy();
    host.remove();
  });
});

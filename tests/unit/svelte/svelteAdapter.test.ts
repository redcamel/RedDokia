import { describe, expect, it } from 'vitest';
import {
  RedDokia,
  redDokia,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from '../../../src/svelte/index';
import {
  mountSvelteViewComponent,
} from '../../../src/svelte/RedDokiaSvelte';
import { RedDokiaStore } from '../../../src/core/RedDokiaStore';

function createMockSvelte5Mountable() {
  const stats = { mountCount: 0, updateCount: 0, unmountCount: 0, lastWidth: 0 };
  const component = {
    mount(_container: HTMLElement, props: RedDokiaViewRenderProps) {
      stats.mountCount++;
      stats.lastWidth = props.width;
      return {
        update(nextProps: RedDokiaViewRenderProps) {
          stats.updateCount++;
          stats.lastWidth = nextProps.width;
        },
        unmount() {
          stats.unmountCount++;
        },
      };
    },
  };
  return { component, stats };
}

describe('reddokia/svelte official adapter', () => {
  it('mounts Svelte 5 mountable components and wires reactive update and unmount lifecycle', () => {
    const { component, stats } = createMockSvelte5Mountable();

    const fakeHost = {} as HTMLElement;
    const fakeProps = {
      viewId: 'viewport',
      groupId: 'center',
      active: true,
      visible: true,
      width: 800,
      height: 600,
    } as RedDokiaViewRenderProps;

    const lifecycle = mountSvelteViewComponent(
      component,
      fakeHost,
      fakeProps
    );

    expect(stats.mountCount).toBe(1);
    expect(stats.lastWidth).toBe(800);
    expect(lifecycle && typeof lifecycle === 'object').toBe(true);

    if (lifecycle && typeof lifecycle === 'object') {
      lifecycle.update?.({ ...fakeProps, width: 1024 });
      expect(stats.updateCount).toBe(1);
      expect(stats.lastWidth).toBe(1024);

      lifecycle.unmount?.();
      expect(stats.unmountCount).toBe(1);
    }
  });

  it('mounts 1-argument and 2-argument DOM mount functions and { mount } objects into host container', () => {
    const fakeHost = { innerHTML: '' } as unknown as HTMLElement;
    const fakeProps = {
      viewId: 'welcome',
      groupId: 'left',
      active: true,
      visible: true,
      width: 300,
      height: 400,
    } as RedDokiaViewRenderProps;

    function OneArgPanel(container: HTMLElement) {
      container.innerHTML = '<h3>Hello Svelte Panel</h3>';
    }

    mountSvelteViewComponent(OneArgPanel, fakeHost, fakeProps);
    expect(fakeHost.innerHTML).toBe('<h3>Hello Svelte Panel</h3>');

    const fakeHost2 = { innerHTML: '' } as unknown as HTMLElement;
    const sfcModule = {
      mount(container: HTMLElement, ctx: RedDokiaViewRenderProps) {
        container.innerHTML = `<span>${ctx.viewId}:${ctx.width}</span>`;
      },
    };
    mountSvelteViewComponent(sfcModule, fakeHost2, fakeProps);
    expect(fakeHost2.innerHTML).toBe('<span>welcome:300</span>');
  });

  it('accepts viewsSchema with Svelte components and integrates with RedDokiaStore', () => {
    const { component: mockComp } = createMockSvelte5Mountable();
    const views: RedDokiaViewSchema[] = [
      {
        id: 'hierarchy',
        title: 'Hierarchy',
        component: mockComp,
      },
      {
        id: 'viewport',
        title: '3D Viewport',
        component: mockComp,
      },
    ];

    const store = new RedDokiaStore({
      views,
      layout: {
        type: 'row',
        children: [
          { id: 'left', children: ['hierarchy'] },
          { id: 'contents', children: ['viewport'] },
        ],
      },
    });
    expect(store.controller.getLayoutState().activeGroupId).toBe('left');
  });

  it('exposes RedDokia and redDokia', () => {
    expect(typeof RedDokia).toBe('function');
    expect(typeof redDokia).toBe('function');
  });

  it('bundles dist/svelte.js with external svelte peer imports and zero react/lucide-react dependencies', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distSvelte = 'dist/svelte.js';
    if (fs.existsSync(distSvelte)) {
      const code = fs.readFileSync(distSvelte, 'utf8');
      expect(code).not.toMatch(/from\s*['"]react['"]/);
      expect(code).not.toMatch(/lucide-react/);
      expect(code).toMatch(/from\s*['"]svelte['"]/);
      expect(code).toMatch(/from\s*['"]svelte\/reactivity['"]/);
    }
  });
});

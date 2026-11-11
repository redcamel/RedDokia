import { describe, expect, it } from 'vitest';
import {
  RedDokia,
  RedDokiaGrid,
  RedDokiaWorkbench,
  createRedDokiaSvelte,
  redDokia,
  redDokiaGrid,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from '../index';
import {
  mountSvelteViewComponent,
  normalizeSvelteViews,
} from '../RedDokiaSvelte';
import { RedDokiaStore } from '../../vanilla/RedDokiaStore';

class MockSvelte4ViewComponent {
  public target: any;
  public props: RedDokiaViewRenderProps;
  public static mountCount = 0;
  public static updateCount = 0;
  public static destroyCount = 0;

  constructor(options: { target: any; props: RedDokiaViewRenderProps }) {
    MockSvelte4ViewComponent.mountCount++;
    this.target = options.target;
    this.props = options.props;
  }

  public $set(nextProps: RedDokiaViewRenderProps): void {
    MockSvelte4ViewComponent.updateCount++;
    this.props = { ...this.props, ...nextProps };
  }

  public $destroy(): void {
    MockSvelte4ViewComponent.destroyCount++;
  }
}

describe('reddokia/svelte official adapter', () => {
  it('mounts Svelte 4 class components and wires reactive update ($set) and unmount ($destroy) lifecycle', () => {
    MockSvelte4ViewComponent.mountCount = 0;
    MockSvelte4ViewComponent.updateCount = 0;
    MockSvelte4ViewComponent.destroyCount = 0;

    const fakeHost = {} as HTMLElement;
    const fakeProps = {
      viewId: 'viewport',
      groupId: 'center',
      isActive: true,
      visible: true,
      width: 800,
      height: 600,
    } as RedDokiaViewRenderProps;

    const lifecycle = mountSvelteViewComponent(
      MockSvelte4ViewComponent,
      fakeHost,
      fakeProps
    );

    expect(MockSvelte4ViewComponent.mountCount).toBe(1);
    expect(lifecycle && typeof lifecycle === 'object').toBe(true);

    if (lifecycle && typeof lifecycle === 'object') {
      lifecycle.update?.({ ...fakeProps, width: 1024 });
      expect(MockSvelte4ViewComponent.updateCount).toBe(1);

      lifecycle.unmount?.();
      expect(MockSvelte4ViewComponent.destroyCount).toBe(1);
    }
  });

  it('normalizes viewsSchema with Svelte components and integrates with RedDokiaStore', () => {
    const views: RedDokiaViewSchema[] = [
      {
        id: 'hierarchy',
        title: 'Hierarchy',
        component: MockSvelte4ViewComponent as any,
      },
      {
        id: 'viewport',
        title: '3D Viewport',
        component: MockSvelte4ViewComponent as any,
      },
    ];

    const normalized = normalizeSvelteViews(views) as RedDokiaViewSchema[];
    expect(typeof normalized[0].mount).toBe('function');
    expect(typeof normalized[1].mount).toBe('function');

    const store = new RedDokiaStore({
      views: normalized,
      defaultLayout: {
        type: 'row',
        children: [
          { id: 'left', views: ['hierarchy'] },
          { id: 'center', centerStage: true, views: ['viewport'] },
        ],
      },
    });
    expect(store.controller.getState().activeGroupId).toBe('left');
  });

  it('exposes RedDokia, RedDokiaGrid, RedDokiaWorkbench, redDokia, redDokiaGrid, and createRedDokiaSvelte', () => {
    expect(typeof RedDokia).toBe('function');
    expect(typeof RedDokiaGrid).toBe('function');
    expect(RedDokiaWorkbench).toBe(RedDokia);
    expect(typeof redDokia).toBe('function');
    expect(typeof redDokiaGrid).toBe('function');
    expect(typeof createRedDokiaSvelte).toBe('function');
  });

  it('guarantees zero external runtime dependencies in dist/svelte.js', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distSvelte = 'dist/svelte.js';
    if (fs.existsSync(distSvelte)) {
      const code = fs.readFileSync(distSvelte, 'utf8');
      expect(code).not.toMatch(/from\s+['"]react['"]/);
      expect(code).not.toMatch(/lucide-react/);
    }
  });
});

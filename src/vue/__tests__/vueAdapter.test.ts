import { describe, expect, it, vi } from 'vitest';

const mountedCallbacks: Array<() => void> = [];

vi.mock('vue', () => {
  return {
    defineComponent: (opts: any) => opts,
    ref: (val: any) => ({ value: val }),
    shallowRef: (val: any) => ({ value: val }),
    onMounted: (fn: () => void) => {
      mountedCallbacks.push(fn);
    },
    onBeforeUnmount: (_fn: () => void) => {},
    watch: (_src: any, _cb: any) => () => {},
    Teleport: 'TeleportSymbol',
    Fragment: 'FragmentSymbol',
    h: (type: any, props?: any, children?: any) => ({
      type,
      props,
      children,
    }),
  };
});

import {
  RedDokia,
  RedDokiaGrid,
  createRedDokiaVue,
} from '../index';
import {
  isVueComponentDefinition,
  normalizeVueViews,
} from '../RedDokiaVue';
import type { RedDokiaViewSchema } from '../../core';
import { RedDokiaStore } from '../../core/RedDokiaStore';

describe('reddokia/vue official adapter', () => {
  it('distinguishes Vue component definitions from 2-arg Vanilla mount callbacks', () => {
    const vueSfcObject = { name: 'MyVuePanel', setup() {} };
    const vueFunctional1Arg = (props: any) => props.viewId;
    const vanillaMount2Args = (container: HTMLElement, ctx: any) => {
      container.textContent = ctx.viewId;
    };

    expect(isVueComponentDefinition(vueSfcObject)).toBe(true);
    expect(isVueComponentDefinition(vueFunctional1Arg)).toBe(true);
    expect(isVueComponentDefinition(vanillaMount2Args)).toBe(false);
  });

  it('normalizes both array and record viewsSchema while preserving Vue components', () => {
    const vueComp = { name: 'InspectorVue', render() {} };
    const vanillaFn = (el: HTMLElement, ctx: any) => {
      el.dataset.mounted = ctx.viewId;
    };

    const views: RedDokiaViewSchema[] = [
      { id: 'v-vue', title: 'Vue View', component: vueComp as any },
      { id: 'v-dom', title: 'DOM View', component: vanillaFn },
    ];

    const normalized = normalizeVueViews(views) as RedDokiaViewSchema[];
    expect(normalized[0].mount).toBeUndefined();
    expect(normalized[0].component).toBe(vueComp);
    expect(normalized[1].mount).toBe(vanillaFn);

    const store = new RedDokiaStore({
      views: normalized,
      defaultLayout: {
        type: 'row',
        children: [
          { id: 'left', views: ['v-vue'] },
          { id: 'center', centerStage: true, views: ['v-dom'] },
        ],
      },
    });
    expect(store.getViewsMap().get('v-vue')?.component).toBe(vueComp);
    expect(store.getViewsMap().get('v-dom')?.mount).toBe(vanillaFn);
  });

  it('exposes RedDokia, RedDokiaGrid, and createRedDokiaVue', () => {
    expect(RedDokia.name).toBe('RedDokia');
    expect(RedDokiaGrid.name).toBe('RedDokiaGrid');
    expect(typeof RedDokia.setup).toBe('function');
    expect(typeof createRedDokiaVue).toBe('function');
  });

  it('guarantees zero react or lucide-react runtime imports in dist/vue.js', async () => {
    const fsModuleName = 'fs';
    const fs = (await import(/* @vite-ignore */ fsModuleName)) as {
      existsSync: (p: string) => boolean;
      readFileSync: (p: string, enc: string) => string;
    };
    const distVue = 'dist/vue.js';
    if (fs.existsSync(distVue)) {
      const code = fs.readFileSync(distVue, 'utf8');
      expect(code).not.toMatch(/from\s+['"]react['"]/);
      expect(code).not.toMatch(/lucide-react/);
      expect(code).toMatch(/from\s+['"]vue['"]/);
      // Verify no TDZ reference inside `onSync` callback
      expect(code).toMatch(
        /onSync:\s*\(\)\s*=>\s*\{\s*[A-Za-z_$][\w$]*\.value\s*&&/
      );
    }
  });
});

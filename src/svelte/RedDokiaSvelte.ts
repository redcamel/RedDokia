import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import type {
  RedDokiaController,
  RedDokiaInstance,
  RedDokiaOptions,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
  RedDokiaViewSpec,
} from '../core/types';
import { RedDokiaEngine } from '../core/RedDokiaEngine';

/**
 * Props accepted by the Svelte `<RedDokia />` component and `use:redDokia` action.
 * Matches the universal RedDokia options interface 1:1.
 *
 * @ko Svelte `<RedDokia />` 컴포넌트 및 `use:redDokia` 액션이 수용하는 속성 인터페이스입니다. React, Vue, Vanilla와 100% 동일합니다.
 */
export interface RedDokiaSvelteProps extends RedDokiaOptions {}

/**
 * Return value of the `use:redDokia` Svelte Action.
 * Directly exposes all {@link RedDokiaController} methods as well as `.controller`.
 *
 * @ko Svelte `use:redDokia` 액션이 반환하는 생명주기 및 컨트롤러 핸들 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있습니다.
 */
export interface RedDokiaSvelteActionReturn extends RedDokiaController {
  readonly controller: RedDokiaController;
  getController(): RedDokiaController;
  update(nextProps: RedDokiaSvelteProps): void;
  destroy(): void;
}

/**
 * Instance interface for Svelte 4/5 `<RedDokia />` and `<RedDokiaGrid />` components.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.openView(...)`) as well as `.controller`.
 *
 * @ko Svelte `<RedDokia />` 및 `<RedDokiaGrid />` 컴포넌트 인스턴스 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaSvelteComponentInstance extends RedDokiaController {
  readonly controller: RedDokiaController;
  getController(): RedDokiaController;
  $set(nextProps: Partial<RedDokiaSvelteProps>): void;
  $destroy(): void;
  destroy(): void;
}

/**
 * Universal Svelte component constructor/function signature compatible with both Svelte 4 (`new RedDokia({ target, props })`) and Svelte 5.
 *
 * @ko Svelte 4(`new RedDokia({ target, props })`)와 Svelte 5 함수형 컴포넌트 호출을 모두 지원하는 유니버설 컴포넌트 타입입니다.
 */
export interface RedDokiaSvelteComponent {
  new (options: {
    target: HTMLElement;
    anchor?: Node | null;
    props?: RedDokiaSvelteProps;
  }): RedDokiaSvelteComponentInstance;
  (
    targetOrAnchor: HTMLElement | Comment | Node,
    props?: RedDokiaSvelteProps
  ): RedDokiaSvelteComponentInstance;
}

/**
 * Mounts a Svelte component (Svelte 4 class component, Svelte 5 component object/factory, or Vanilla mount handler)
 * into a persistent RedDokia `hostEl` container with reactive `update(ctx)` and `unmount()` lifecycle hooks.
 *
 * @ko Svelte 컴포넌트(Svelte 4 클래스 컴포넌트, Svelte 5 마운트 객체, 또는 Vanilla 마운트 함수)를 영구 `hostEl` 컨테이너에 마운트하고 `update`/`unmount` 생명주기를 연결합니다.
 */
export function mountSvelteViewComponent(
  comp: any,
  container: HTMLElement,
  initialProps: RedDokiaViewRenderProps
): RedDokiaViewLifecycle | (() => void) | void {
  if (!comp) return;

  // 1. Object with explicit mount(container, ctx) method
  if (typeof comp === 'object' && typeof comp.mount === 'function') {
    return comp.mount(container, initialProps);
  }

  if (typeof comp === 'function') {
    // 2. Svelte 4 Class Component (`class extends SvelteComponent` or prototype with `$set` / `$destroy`)
    const proto = comp.prototype;
    const isClassOrSvelte4 =
      Boolean(proto && (proto.$set || proto.$destroy)) ||
      /^class\s/.test(Function.prototype.toString.call(comp));

    if (isClassOrSvelte4) {
      const instance = new comp({
        target: container,
        props: initialProps,
      });
      return {
        update(nextProps: RedDokiaViewRenderProps) {
          instance.$set?.(nextProps);
        },
        unmount() {
          instance.$destroy?.();
        },
      };
    }

    // 3. Standard 2-argument Vanilla/Svelte mount callback `(container, ctx) => ...`
    if (comp.length >= 2) {
      return (comp as RedDokiaViewMountHandler)(container, initialProps);
    }

    // 4. 1-argument factory or Svelte 5 wrapper function `comp({ target, props })`
    try {
      const instance = comp({ target: container, props: initialProps });
      if (typeof instance === 'function') {
        return instance;
      }
      if (instance && typeof instance === 'object') {
        return {
          update(nextProps: RedDokiaViewRenderProps) {
            instance.$set?.(nextProps);
            instance.update?.(nextProps);
          },
          unmount() {
            instance.$destroy?.();
            instance.unmount?.();
            instance.destroy?.();
          },
        };
      }
    } catch {
      // Fallback: invoke as `new comp({ target, props })`
      const instance = new comp({
        target: container,
        props: initialProps,
      });
      return {
        update(nextProps: RedDokiaViewRenderProps) {
          instance.$set?.(nextProps);
        },
        unmount() {
          instance.$destroy?.();
        },
      };
    }
  }
}

/**
 * Normalizes `RedDokiaViewSchema[]` so any Svelte component assigned to `spec.component`
 * is automatically bridged into `spec.mount` with reactive prop updates and Zero-Unmount preservation.
 *
 * @ko `viewsSchema.ts`의 `spec.component`에 지정된 Svelte 컴포넌트를 영구 DOM 호스트(`hostEl`)의 `spec.mount` 브릿지로 정규화합니다.
 */
export function normalizeSvelteViews(
  views: RedDokiaOptions['views'] | undefined
): RedDokiaOptions['views'] {
  if (!views) return [];
  if (Array.isArray(views)) {
    return views.map((spec) => {
      if (spec.mount || !spec.component) {
        return spec;
      }
      const rawComp = spec.component;
      return {
        ...spec,
        mount: (container: HTMLElement, ctx: RedDokiaViewRenderProps) =>
          mountSvelteViewComponent(rawComp, container, ctx),
      };
    });
  }
  const out: Record<string, RedDokiaViewSpec> = {};
  for (const [key, spec] of Object.entries(views)) {
    if (spec.mount || !spec.component) {
      out[key] = spec;
    } else {
      const rawComp = spec.component;
      out[key] = {
        ...spec,
        mount: (container: HTMLElement, ctx: RedDokiaViewRenderProps) =>
          mountSvelteViewComponent(rawComp, container, ctx),
      };
    }
  }
  return out;
}

function createSvelteActionWithPreset(gridPreset = false) {
  return function redDokiaAction(
    node: HTMLElement,
    props: RedDokiaSvelteProps
  ): RedDokiaSvelteActionReturn {
    ensureRedDokiaStyles();
    const buildOpts = (p: RedDokiaSvelteProps): RedDokiaOptions => ({
      ...p,
      showTopBar: p.showTopBar ?? (gridPreset ? false : undefined),
      showEdgeBars: p.showEdgeBars ?? (gridPreset ? false : undefined),
      showStatusBar: p.showStatusBar ?? (gridPreset ? false : undefined),
      views: normalizeSvelteViews(p.views || []),
    });

    const engine = new RedDokiaEngine(node, buildOpts(props), {
      mountDynamicComponent: (comp, container, ctx) =>
        mountSvelteViewComponent(comp, container, ctx),
    });

    return {
      ...engine.controller,
      get controller() {
        return engine.controller;
      },
      getController() {
        return engine.controller;
      },
      update(nextProps: RedDokiaSvelteProps) {
        engine.setOptions(buildOpts(nextProps));
      },
      destroy() {
        engine.destroy();
      },
    };
  };
}

/**
 * Svelte Action (`use:redDokia={options}`) that mounts a full RedDokia workbench into any DOM element.
 *
 * @ko `<div use:redDokia={{ defaultLayout: LAYOUT, views: VIEWS }} />` 형태로 사용하는 Svelte 공식 액션입니다.
 */
export const redDokia = createSvelteActionWithPreset(false);

/**
 * Svelte Action (`use:redDokiaGrid={options}`) with pure grid preset (`showTopBar: false`, `showEdgeBars: false`, `showStatusBar: false`) by default.
 *
 * @ko 상단바·엣지바·상태바 없는 순수 그리드 프리셋이 기본 적용된 Svelte 액션입니다.
 */
export const redDokiaGrid = createSvelteActionWithPreset(true);

function createUniversalSvelteComponent(
  gridPreset = false
): RedDokiaSvelteComponent {
  function SvelteRedDokiaComponent(
    this: any,
    firstArg:
      | {
          target: HTMLElement;
          anchor?: Node | null;
          props?: RedDokiaSvelteProps;
        }
      | HTMLElement
      | Comment
      | Node,
    secondArg?: RedDokiaSvelteProps
  ): RedDokiaSvelteComponentInstance {
    ensureRedDokiaStyles();

    let hostContainer: HTMLElement;
    let initialProps: RedDokiaSvelteProps;
    let ownsWrapper = false;

    // Detect Svelte 4 `new RedDokia({ target, anchor, props })` vs Svelte 5 `RedDokia(anchor, props)`
    if (
      firstArg &&
      typeof firstArg === 'object' &&
      'target' in firstArg &&
      firstArg.target instanceof HTMLElement
    ) {
      hostContainer = firstArg.target;
      initialProps = firstArg.props ?? ({ views: [] } as RedDokiaSvelteProps);
    } else if (firstArg instanceof HTMLElement) {
      hostContainer = firstArg;
      initialProps = secondArg ?? ({ views: [] } as RedDokiaSvelteProps);
    } else if (
      firstArg instanceof Node &&
      firstArg.parentNode instanceof HTMLElement
    ) {
      const wrapper = document.createElement('div');
      wrapper.className = 'reddokia-svelte-host';
      wrapper.style.width = '100%';
      wrapper.style.height = '100%';
      wrapper.style.flex = '1 1 0%';
      wrapper.style.minWidth = '0';
      wrapper.style.minHeight = '0';
      wrapper.style.display = 'flex';
      firstArg.parentNode.insertBefore(wrapper, firstArg);
      hostContainer = wrapper;
      ownsWrapper = true;
      initialProps = secondArg ?? ({ views: [] } as RedDokiaSvelteProps);
    } else {
      throw new Error(
        '[RedDokia Svelte] Invalid target container passed to RedDokia component.'
      );
    }

    const actionHandle = createSvelteActionWithPreset(gridPreset)(
      hostContainer,
      initialProps
    );

    const instance: RedDokiaSvelteComponentInstance = {
      ...actionHandle.controller,
      get controller() {
        return actionHandle.controller;
      },
      getController() {
        return actionHandle.controller;
      },
      $set(nextProps: Partial<RedDokiaSvelteProps>) {
        initialProps = { ...initialProps, ...nextProps };
        actionHandle.update(initialProps);
      },
      $destroy() {
        actionHandle.destroy();
        if (ownsWrapper) {
          hostContainer.remove();
        }
      },
      destroy() {
        instance.$destroy();
      },
    };

    return instance;
  }

  return SvelteRedDokiaComponent as unknown as RedDokiaSvelteComponent;
}

/**
 * Primary Svelte `<RedDokia />` component compatible with both Svelte 4 and Svelte 5.
 * Accepts the exact same `defaultLayout` and `views` schemas as React, Vue, and Vanilla.
 *
 * @ko Svelte 4 및 Svelte 5와 모두 호환되는 `<RedDokia />` 메인 컴포넌트입니다. React, Vue, Vanilla와 100% 동일한 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaSvelteComponent =
  createUniversalSvelteComponent(false);

/**
 * Pure Grid preset Svelte `<RedDokiaGrid />` component (`showTopBar: false`, `showEdgeBars: false`, `showStatusBar: false` by default).
 *
 * @ko 상단바·엣지바·상태바를 제외한 순수 그리드 프리셋이 기본 적용된 Svelte `<RedDokiaGrid />` 컴포넌트입니다.
 */
export const RedDokiaGrid: RedDokiaSvelteComponent =
  createUniversalSvelteComponent(true);

/**
 * Imperative helper to mount a RedDokia instance with Svelte view component support.
 *
 * @ko Svelte 뷰 컴포넌트를 포함한 `viewsSchema.ts`를 지정된 DOM 컨테이너에 마운트하는 헬퍼 함수입니다.
 */
export function createRedDokiaSvelte(
  container: HTMLElement,
  options: RedDokiaSvelteProps
): RedDokiaInstance {
  ensureRedDokiaStyles();
  return new RedDokiaEngine(
    container,
    {
      ...options,
      views: normalizeSvelteViews(options.views || []),
    },
    {
      mountDynamicComponent: (comp, containerEl, ctx) =>
        mountSvelteViewComponent(comp, containerEl, ctx),
    }
  );
}

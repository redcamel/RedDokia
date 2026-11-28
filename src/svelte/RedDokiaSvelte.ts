import { mount, onDestroy, unmount } from 'svelte';
import { SvelteMap } from 'svelte/reactivity';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import type {
  RedDokiaController,
  RedDokiaProps,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from '../core/types';
import { RedDokia as RedDokiaCore } from '../core/RedDokiaEngine';

/**
 * Return value of the `use:redDokia` Svelte Action.
 * Directly exposes all {@link RedDokiaController} methods as well as `.controller`.
 *
 * @ko Svelte `use:redDokia` 액션이 반환하는 생명주기 및 컨트롤러 핸들 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있습니다.
 */
export interface RedDokiaSvelteActionReturn extends RedDokiaController {
  readonly controller: RedDokiaController;
  update(nextProps: RedDokiaProps): void;
  destroy(): void;
}

/**
 * Instance interface for the Svelte 5 `<RedDokia />` component.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.openView(...)`) as well as `.controller`.
 *
 * @ko Svelte 5 `<RedDokia />` 컴포넌트 인스턴스 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaSvelteComponentInstance extends RedDokiaController {
  readonly controller: RedDokiaController;
  update(nextProps: Partial<RedDokiaProps>): void;
  destroy(): void;
}

/**
 * Svelte 5 component signature for `<RedDokia />`.
 *
 * @ko Svelte 5 함수형 `<RedDokia />` 컴포넌트 타입입니다.
 */
export interface RedDokiaSvelteComponent {
  (
    targetOrAnchor: HTMLElement | Comment | Node,
    props?: RedDokiaProps
  ): RedDokiaSvelteComponentInstance;
}

function createReactiveSvelteProps(initialProps: RedDokiaViewRenderProps): {
  props: RedDokiaViewRenderProps;
  update: (nextProps: RedDokiaViewRenderProps) => void;
} {
  const store = new SvelteMap<string, unknown>(Object.entries(initialProps));
  const propsProxy = new Proxy(
    {},
    {
      get(_target, prop) {
        return typeof prop === 'string' ? store.get(prop) : undefined;
      },
      has(_target, prop) {
        return typeof prop === 'string' && store.has(prop);
      },
      ownKeys() {
        return Array.from(store.keys());
      },
      getOwnPropertyDescriptor(_target, prop) {
        if (typeof prop === 'string' && store.has(prop)) {
          return {
            enumerable: true,
            configurable: true,
            value: store.get(prop),
          };
        }
        return undefined;
      },
    }
  ) as RedDokiaViewRenderProps;

  return {
    props: propsProxy,
    update(nextProps: RedDokiaViewRenderProps) {
      for (const [k, v] of Object.entries(nextProps)) {
        if (store.get(k) !== v) {
          store.set(k, v);
        }
      }
    },
  };
}

/**
 * Mounts a Svelte 5 `.svelte` component (via `svelte`'s `mount`/`unmount` + reactive props), a `{ mount(container, ctx) }` wrapper object, or a DOM mount handler into a persistent RedDokia `hostEl` container.
 *
 * @ko Svelte 5 `.svelte` 컴포넌트(`svelte`의 `mount`/`unmount` + 반응형 props), `{ mount(container, ctx) }` 래퍼 객체, 또는 Vanilla DOM 마운트 함수를 영구 `hostEl` 컨테이너에 마운트하고 `update`/`unmount` 생명주기를 연결합니다.
 */
/** @internal */
export function mountSvelteViewComponent(
  comp: any,
  container: HTMLElement,
  initialProps: RedDokiaViewRenderProps
): RedDokiaViewLifecycle | (() => void) | void {
  if (!comp) return;

  // 1. Object with explicit mount(container, ctx) method (custom bridge / playground SFC adapter)
  if (typeof comp === 'object' && typeof comp.mount === 'function') {
    return comp.mount(container, initialProps);
  }

  if (typeof comp === 'function') {
    // 2. Native Svelte 5 compiled component `($$anchor, $$props)` in browser DOM
    if (
      comp.length >= 2 &&
      typeof document !== 'undefined' &&
      typeof HTMLElement !== 'undefined' &&
      container instanceof HTMLElement
    ) {
      const reactive = createReactiveSvelteProps(initialProps);
      try {
        const instance = (
          mount as (
            component: unknown,
            options: { target: Element; props?: unknown }
          ) => Record<string, unknown>
        )(comp, {
          target: container,
          props: reactive.props,
        });
        return {
          update(nextProps: RedDokiaViewRenderProps) {
            reactive.update(nextProps);
          },
          unmount() {
            void unmount(instance);
          },
        };
      } catch {
        // Fallback for 2-argument Vanilla DOM mount callbacks `(container, ctx) => ...`
        container.innerHTML = '';
      }
    }

    // 3. Standard Vanilla DOM mount handler `(container, ctx) => cleanup | lifecycle`
    return (comp as RedDokiaViewMountHandler)(container, initialProps);
  }
}

function createSvelteAction() {
  return function redDokiaAction(
    node: HTMLElement,
    props: RedDokiaProps
  ): RedDokiaSvelteActionReturn {
    ensureRedDokiaStyles(undefined, {
      disabled: props.injectStyles === false,
      nonce: props.styleNonce,
    });

    const engine = new RedDokiaCore(node, props, {
      mountDynamicComponent: (comp, container, ctx) =>
        mountSvelteViewComponent(comp, container, ctx),
    });

    return {
      ...engine.controller,
      get controller() {
        return engine.controller;
      },
      update(nextProps: RedDokiaProps) {
        engine.setOptions(nextProps);
      },
      destroy() {
        engine.destroy();
      },
    };
  };
}

/**
 * Svelte Action (`use:redDokia={options}`) that mounts a RedDokia docking layout into any DOM element.
 *
 * @ko `<div use:redDokia={{ layout: LAYOUT, views: VIEWS }} />` 형태로 사용하는 Svelte 공식 액션입니다.
 */
export const redDokia = createSvelteAction();

function createSvelte5Component(): RedDokiaSvelteComponent {
  function SvelteRedDokiaComponent(
    targetOrAnchor: HTMLElement | Comment | Node,
    props?: RedDokiaProps
  ): RedDokiaSvelteComponentInstance {
    let hostContainer: HTMLElement;
    let currentProps: RedDokiaProps = props ?? ({ views: [] } as RedDokiaProps);
    let ownsWrapper = false;

    if (targetOrAnchor instanceof HTMLElement) {
      hostContainer = targetOrAnchor;
    } else if (
      targetOrAnchor instanceof Node &&
      targetOrAnchor.parentNode instanceof HTMLElement
    ) {
      const wrapper = document.createElement('div');
      wrapper.className = 'reddokia-svelte-host';
      wrapper.style.width = '100%';
      wrapper.style.height = '100%';
      wrapper.style.flex = '1 1 0%';
      wrapper.style.minWidth = '0';
      wrapper.style.minHeight = '0';
      wrapper.style.display = 'flex';
      targetOrAnchor.parentNode.insertBefore(wrapper, targetOrAnchor);
      hostContainer = wrapper;
      ownsWrapper = true;
    } else {
      throw new Error(
        '[RedDokia Svelte] Invalid target container passed to RedDokia component.'
      );
    }

    const actionHandle = redDokia(hostContainer, currentProps);
    let destroyed = false;

    const destroyAll = () => {
      if (destroyed) return;
      destroyed = true;
      actionHandle.destroy();
      if (ownsWrapper) {
        hostContainer.remove();
      }
    };

    // Automatically clean up when mounted inside a Svelte 5 component template (`<RedDokia />`)
    try {
      onDestroy(destroyAll);
    } catch {
      // Ignore when invoked imperatively outside a Svelte component initialization context
    }

    return {
      ...actionHandle.controller,
      get controller() {
        return actionHandle.controller;
      },
      update(nextProps: Partial<RedDokiaProps>) {
        currentProps = { ...currentProps, ...nextProps };
        actionHandle.update(currentProps);
      },
      destroy: destroyAll,
    };
  }

  return SvelteRedDokiaComponent;
}

/**
 * Primary Svelte 5 `<RedDokia />` component.
 * Accepts the exact same `layout` and `views` schemas as React, Vue, and Vanilla.
 *
 * @ko Svelte 5용 `<RedDokia />` 메인 컴포넌트입니다. React, Vue, Vanilla와 100% 동일한 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaSvelteComponent = createSvelte5Component();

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
 * Lifecycle handle returned by the `use:redDokia` Svelte action.
 * Directly exposes all {@link RedDokiaController} methods along with `.controller`.
 *
 * @ko Svelte `use:redDokia` 액션이 반환하는 생명주기 및 컨트롤러 핸들 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaSvelteActionReturn extends RedDokiaController {
  /**
   * Imperative controller API for inspecting and mutating the workbench state.
   * @ko 워크벤치 상태를 조회하고 제어하는 명령형 컨트롤러 API.
   */
  readonly controller: RedDokiaController;
  /**
   * Updates workbench props dynamically when the Svelte action parameter changes.
   * @ko Svelte 액션 파라미터가 변경될 때 워크벤치 설정을 동적으로 갱신합니다.
   *
   * @param nextProps - Updated `RedDokiaProps`
   * @ko @param nextProps - 갱신할 `RedDokiaProps` 설정 객체
   */
  update(nextProps: RedDokiaProps): void;
  /**
   * Tears down the workbench instance when the host DOM element is unmounted.
   * @ko 호스트 DOM 요소가 언마운트될 때 워크벤치 인스턴스를 정리하고 파괴합니다.
   */
  destroy(): void;
}

/**
 * Instance interface returned by the Svelte 5 `<RedDokia />` component.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.openView(...)`) along with `.controller`.
 *
 * @ko Svelte 5 `<RedDokia />` 컴포넌트 인스턴스 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaSvelteComponentInstance extends RedDokiaController {
  /**
   * Imperative controller API for inspecting and mutating the workbench state.
   * @ko 워크벤치 상태를 조회하고 제어하는 명령형 컨트롤러 API.
   */
  readonly controller: RedDokiaController;
  /**
   * Updates workbench props dynamically without unmounting active views.
   * @ko 활성 뷰 언마운트 없이 워크벤치 설정 옵션을 동적으로 갱신합니다.
   *
   * @param nextProps - Partial `RedDokiaProps` patch
   * @ko @param nextProps - 갱신할 부분 `RedDokiaProps` 옵션 객체
   */
  update(nextProps: Partial<RedDokiaProps>): void;
  /**
   * Tears down the workbench instance and releases all listeners and DOM nodes.
   * @ko 워크벤치 인스턴스와 모든 이벤트 리스너 및 DOM 노드를 정리하고 파괴합니다.
   */
  destroy(): void;
}

/**
 * Svelte 5 component signature for `<RedDokia />`.
 *
 * @ko Svelte 5 함수형 `<RedDokia />` 컴포넌트 시그니처입니다.
 */
export interface RedDokiaSvelteComponent {
  /**
   * Mounts the `<RedDokia />` component into the Svelte target or anchor node.
   * @ko Svelte 타겟 또는 앵커 노드에 `<RedDokia />` 컴포넌트를 마운트합니다.
   *
   * @param targetOrAnchor - Target DOM element or Svelte anchor node
   * @ko @param targetOrAnchor - 마운트할 대상 DOM 엘리먼트 또는 Svelte 앵커 노드
   * @param props - Optional `RedDokiaProps` configuration
   * @ko @param props - 선택적 `RedDokiaProps` 워크벤치 설정 객체
   * @returns Mounted `RedDokiaSvelteComponentInstance`
   * @ko @returns 마운트된 `RedDokiaSvelteComponentInstance` 인스턴스
   */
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
 * Mounts a Svelte 5 component (via native `mount`/`unmount` and `SvelteMap`-backed reactive props), a `{ mount(container, ctx) }` wrapper object, or a Vanilla DOM mount handler into a persistent RedDokia `hostEl`.
 *
 * @ko Svelte 5 컴포넌트(네이티브 `mount`/`unmount` 및 `SvelteMap` 기반 반응형 props), `{ mount(container, ctx) }` 래퍼 객체, 또는 Vanilla DOM 마운트 핸들러를 영구 `hostEl` 컨테이너에 마운트하고 `update`/`unmount` 생명주기를 연결합니다.
 * @internal
 */
export function mountSvelteViewComponent(
  comp: any,
  container: HTMLElement,
  initialProps: RedDokiaViewRenderProps
): RedDokiaViewLifecycle | (() => void) | void {
  if (!comp) return;

  if (typeof comp === 'object' && typeof comp.mount === 'function') {
    return comp.mount(container, initialProps);
  }

  if (typeof comp === 'function') {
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
        // Fall back to a 2-argument Vanilla DOM mount handler `(container, ctx) => ...`.
        container.innerHTML = '';
      }
    }

    return (comp as RedDokiaViewMountHandler)(container, initialProps);
  }
}

/**
 * Svelte action (`use:redDokia={options}`) that mounts a RedDokia docking workbench into any DOM element.
 *
 * @ko `<div use:redDokia={{ layout: LAYOUT, views: VIEWS }} />` 형태로 사용하는 Svelte 5 공식 액션입니다.
 */
export function redDokia(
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
}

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

    // Register automatic teardown via `onDestroy` when invoked inside a Svelte 5 component context.
    try {
      onDestroy(destroyAll);
    } catch {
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
 * Primary Svelte 5 `<RedDokia />` docking workbench component using native `mount`/`unmount`/`onDestroy` and `SvelteMap`-backed reactive props.
 * Accepts the same `layout` and `views` schemas as React, Vue, and Vanilla.
 *
 * @ko 네이티브 `mount`/`unmount`/`onDestroy`와 `SvelteMap` 기반 반응형 props를 사용하는 Svelte 5용 `<RedDokia />` 메인 도킹 워크벤치 컴포넌트입니다. React, Vue, Vanilla와 동일한 `layout` 및 `views` 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaSvelteComponent = createSvelte5Component();

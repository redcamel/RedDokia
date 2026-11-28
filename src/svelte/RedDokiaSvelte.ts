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
 * Instance interface for the Svelte 4/5 `<RedDokia />` component.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.openView(...)`) as well as `.controller`.
 *
 * @ko Svelte `<RedDokia />` 컴포넌트 인스턴스 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaSvelteComponentInstance extends RedDokiaController {
  readonly controller: RedDokiaController;
  $set(nextProps: Partial<RedDokiaProps>): void;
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
    props?: RedDokiaProps;
  }): RedDokiaSvelteComponentInstance;
  (
    targetOrAnchor: HTMLElement | Comment | Node,
    props?: RedDokiaProps
  ): RedDokiaSvelteComponentInstance;
}

/**
 * Mounts a Svelte component (Svelte 4 class component, Svelte 5 component object/factory, or Vanilla mount handler)
 * into a persistent RedDokia `hostEl` container with reactive `update(ctx)` and `unmount()` lifecycle hooks.
 *
 * @ko Svelte 컴포넌트(Svelte 4 클래스 컴포넌트, Svelte 5 마운트 객체, 또는 Vanilla 마운트 함수)를 영구 `hostEl` 컨테이너에 마운트하고 `update`/`unmount` 생명주기를 연결합니다.
 */
/** @internal */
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
    const fnStr = Function.prototype.toString.call(comp);
    const isClassOrSvelte4 =
      Boolean(proto && (proto.$set || proto.$destroy)) ||
      /^class\s/.test(fnStr);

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

    // 3. Explicit `{ target, props }` factory function (destructures `{ target }` or `{ props }` in first parameter)
    const expectsOptionsObject =
      /^\s*(?:function\b[^(]*|\()?\s*\(\s*\{/.test(fnStr);
    if (!expectsOptionsObject) {
      return (comp as RedDokiaViewMountHandler)(container, initialProps);
    }

    // 4. 1-argument `{ target, props }` factory function `comp({ target, props })`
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
      return (comp as RedDokiaViewMountHandler)(container, initialProps);
    }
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

function createUniversalSvelteComponent(): RedDokiaSvelteComponent {
  function SvelteRedDokiaComponent(
    this: any,
    firstArg:
      | {
          target: HTMLElement;
          anchor?: Node | null;
          props?: RedDokiaProps;
        }
      | HTMLElement
      | Comment
      | Node,
    secondArg?: RedDokiaProps
  ): RedDokiaSvelteComponentInstance {
    let hostContainer: HTMLElement;
    let initialProps: RedDokiaProps;
    let ownsWrapper = false;

    // Detect Svelte 4 `new RedDokia({ target, anchor, props })` vs Svelte 5 `RedDokia(anchor, props)`
    if (
      firstArg &&
      typeof firstArg === 'object' &&
      'target' in firstArg &&
      firstArg.target instanceof HTMLElement
    ) {
      hostContainer = firstArg.target;
      initialProps = firstArg.props ?? ({ views: [] } as RedDokiaProps);
    } else if (firstArg instanceof HTMLElement) {
      hostContainer = firstArg;
      initialProps = secondArg ?? ({ views: [] } as RedDokiaProps);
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
      initialProps = secondArg ?? ({ views: [] } as RedDokiaProps);
    } else {
      throw new Error(
        '[RedDokia Svelte] Invalid target container passed to RedDokia component.'
      );
    }

    const actionHandle = redDokia(
      hostContainer,
      initialProps
    );

    const instance: RedDokiaSvelteComponentInstance = {
      ...actionHandle.controller,
      get controller() {
        return actionHandle.controller;
      },
      $set(nextProps: Partial<RedDokiaProps>) {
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
 * Accepts the exact same `layout` and `views` schemas as React, Vue, and Vanilla.
 *
 * @ko Svelte 4 및 Svelte 5와 모두 호환되는 `<RedDokia />` 메인 컴포넌트입니다. React, Vue, Vanilla와 100% 동일한 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaSvelteComponent =
  createUniversalSvelteComponent();

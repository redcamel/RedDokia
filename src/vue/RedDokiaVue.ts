import {
  Teleport,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
  type DefineComponent,
} from 'vue';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import type {
  RedDokiaController,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaProps,
  RedDokiaResizeEvent,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from '../core/types';
import { RedDokia as RedDokiaCore } from '../core/RedDokiaEngine';

/**
 * Public instance interface exposed on `<RedDokia ref="dockRef" />` in Vue 3.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.value?.openView(...)`) along with `.controller`.
 *
 * @ko Vue 3에서 `<RedDokia ref="dockRef" />`를 통해 노출되는 공개 인스턴스 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaVueExpose extends RedDokiaController {
  /**
   * Imperative controller handle (or `null` before mount completes).
   * @ko 마운트된 명령형 컨트롤러 핸들 (마운트 완료 전에는 `null`).
   */
  readonly controller: RedDokiaController | null;
}

/**
 * Emitted event signatures for the Vue 3 `<RedDokia />` component.
 *
 * @ko Vue 3 `<RedDokia />` 컴포넌트의 이벤트(`emit`) 시그니처 정의입니다.
 */
export interface RedDokiaVueEmits {
  /**
   * Fired once when the workbench mounts with its `RedDokiaController`.
   * @ko 워크벤치 마운트 완료 시 `RedDokiaController`와 함께 발생하는 이벤트.
   *
   * @param controller - Active workbench controller instance
   * @ko @param controller - 활성 워크벤치 컨트롤러 인스턴스
   */
  ready: (controller: RedDokiaController) => void;
  /**
   * Fired whenever the workbench layout state changes.
   * @ko 레이아웃 상태가 변경될 때마다 발생하는 이벤트.
   *
   * @param state - Updated `RedDokiaLayoutState`
   * @ko @param state - 갱신된 `RedDokiaLayoutState` 상태 객체
   */
  layoutChange: (state: RedDokiaLayoutState) => void;
  /**
   * Fired once per frame with batched resize events for resized visible views.
   * @ko 표시 중인 뷰 크기가 변경될 때 프레임당 1회 발생하는 배치 리사이즈 이벤트.
   *
   * @param events - Resize events keyed by `viewId`
   * @ko @param events - `viewId`를 키로 하는 리사이즈 이벤트 맵
   */
  viewResize: (events: Readonly<Record<string, RedDokiaResizeEvent>>) => void;
}

/**
 * Volar-compatible `DefineComponent` type for the Vue 3 `<RedDokia />` component with full prop, emit, and `ref` expose inference.
 *
 * @ko Volar IDE에서 모든 props, 이벤트(`@ready`, `@layout-change`, `@view-resize`) 및 `ref` 컨트롤러 메서드 자동완성과 타입 검사를 지원하는 Vue 3 `<RedDokia />` `DefineComponent` 타입입니다.
 */
export type RedDokiaVueComponent = DefineComponent<
  RedDokiaProps,
  RedDokiaVueExpose,
  any,
  any,
  any,
  any,
  any,
  RedDokiaVueEmits
>;

/**
 * Determines whether a `viewSchema.component` value is a Vue component definition rather than a 2-argument Vanilla DOM mount callback `(container, ctx) => ...`.
 *
 * @ko `viewSchema.component`가 Vue 컴포넌트 정의인지 또는 2인자 Vanilla DOM 마운트 콜백(`(container, ctx) => ...`)인지 판별합니다.
 * @internal
 */
export function isVueComponentDefinition(comp: unknown): boolean {
  if (!comp) return false;
  if (typeof comp === 'object') {
    return true;
  }
  if (typeof comp === 'function') {
    return comp.length < 2;
  }
  return false;
}

const VUE_VIEW_RENDER_PROP_KEYS = [
  'viewId',
  'viewSchema',
  'groupId',
  'active',
  'visible',
  'isFloating',
  'isPopout',
  'width',
  'height',
  'layoutState',
  'geometry',
  'controller',
  'params',
];

function ensureVueViewComponentProps<T>(comp: T): T {
  if (
    comp &&
    (typeof comp === 'object' || typeof comp === 'function') &&
    !(comp as Record<string, any>).props
  ) {
    (comp as Record<string, any>).props = VUE_VIEW_RENDER_PROP_KEYS;
  }
  return comp;
}

/**
 * Normalizes `RedDokiaViewSchema[]` so Vue component definitions declare standard `RedDokiaViewRenderProps` without extraneous attribute warnings.
 *
 * @ko `views` 배열의 Vue 컴포넌트가 불필요한 속성 경고 없이 표준 `RedDokiaViewRenderProps`를 수용하도록 정규화합니다.
 * @internal
 */
export function normalizeVueViews(
  views: RedDokiaProps['views'] | undefined
): RedDokiaProps['views'] {
  if (!views || !Array.isArray(views)) return [];
  return views.map((spec) => {
    if (spec.component && isVueComponentDefinition(spec.component)) {
      ensureVueViewComponentProps(spec.component);
    }
    return spec;
  });
}

const VUE_PROP_KEYS = [
  'views',
  'layout',
  'onLayoutChange',
  'onBeforeCloseView',
  'onViewResize',
  'onReady',
  'tabContextMenu',
  'theme',
  'panelShape',
  'themeTokens',
  'themes',
  'locale',
  'localeStrings',
  'storageKey',
  'className',
  'style',
  'groupActions',
  'injectStyles',
  'styleNonce',
  'popoutFavicon',
  'onExternalNativeDrop',
];

/**
 * Primary Vue 3 `<RedDokia />` docking workbench component with Zero-Unmount `<Teleport>` view hosting and Volar `DefineComponent` typing.
 * Accepts the same `layout` and `views` schemas as React, Svelte, and Vanilla.
 *
 * @ko Zero-Unmount `<Teleport>` 뷰 호스팅과 Volar `DefineComponent` 타입 추론을 제공하는 Vue 3용 `<RedDokia />` 메인 도킹 워크벤치 컴포넌트입니다. React, Svelte, Vanilla와 동일한 `layout` 및 `views` 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaVueComponent = defineComponent({
    name: 'RedDokia',
    props: VUE_PROP_KEYS,
    emits: ['ready', 'layoutChange', 'viewResize'],
    setup(
      props: Record<string, any>,
      {
        slots,
        expose,
        emit,
      }: {
        slots: Record<string, ((...args: any[]) => any) | undefined>;
        expose: (exposed: RedDokiaVueExpose) => void;
        emit: (event: string, ...args: any[]) => void;
      }
    ) {
      const containerRef = ref<HTMLElement | null>(null);
      const engineRef = shallowRef<RedDokiaCore | null>(null);
      const syncTick = ref(0);
      const mountedEntries = shallowRef<
        Array<{
          viewId: string;
          hostEl: HTMLElement;
          renderProps: RedDokiaViewRenderProps;
        }>
      >([]);

      const exposedTarget: Record<string, any> = {
        get controller() {
          return engineRef.value?.controller ?? null;
        },
      };

      const buildOptions = (): RedDokiaProps => {
        const rawLayout = props.layout as RedDokiaLayoutSchema | undefined;
        let resolvedLayout = rawLayout;
        if (
          (slots['top-bar-left'] ||
            slots['top-bar-right'] ||
            slots['status-bar-left'] ||
            slots['status-bar-right']) &&
          rawLayout &&
          typeof rawLayout === 'object' &&
          !('children' in rawLayout)
        ) {
          resolvedLayout = {
            ...rawLayout,
            ...((slots['top-bar-left'] || slots['top-bar-right']) &&
            !rawLayout.topBar
              ? { topBar: true }
              : {}),
            ...((slots['status-bar-left'] || slots['status-bar-right']) &&
            !rawLayout.statusBar
              ? { statusBar: true }
              : {}),
          };
        }
        return {
          ...(props as Partial<RedDokiaProps>),
          views: normalizeVueViews(
            props.views as RedDokiaProps['views']
          ),
          layout: resolvedLayout,
          onReady: (ctrl: RedDokiaController) => {
            Object.assign(exposedTarget, ctrl);
            props.onReady?.(ctrl);
            emit('ready', ctrl);
          },
          onLayoutChange: (nextState: RedDokiaLayoutState) => {
            props.onLayoutChange?.(nextState);
            emit('layoutChange', nextState);
          },
          onViewResize: (
            events: Readonly<Record<string, RedDokiaResizeEvent>>
          ) => {
            props.onViewResize?.(events);
            emit('viewResize', events);
          },
        };
      };

      onMounted(() => {
        ensureRedDokiaStyles(undefined, {
          disabled: props.injectStyles === false,
          nonce: props.styleNonce,
        });
        const el = containerRef.value;
        if (!el) return;

        const engine = new RedDokiaCore(el, buildOptions(), {
          hasTopBarLeft: (renderer?: unknown) =>
            Boolean(slots['top-bar-left']) ||
            isVueComponentDefinition(renderer),
          hasTopBarRight: (renderer?: unknown) =>
            Boolean(slots['top-bar-right']) ||
            isVueComponentDefinition(renderer),
          hasStatusBarLeft: (renderer?: unknown) =>
            Boolean(slots['status-bar-left']) ||
            isVueComponentDefinition(renderer),
          hasStatusBarRight: (renderer?: unknown) =>
            Boolean(slots['status-bar-right']) ||
            isVueComponentDefinition(renderer),
          hasEmptyContents: (renderer?: unknown) =>
            Boolean(slots['empty-contents']) ||
            isVueComponentDefinition(renderer),
          hasGroupActions: (renderer?: unknown) =>
            Boolean(slots['group-actions']) ||
            isVueComponentDefinition(renderer),
          mountDynamicComponent: (comp, containerEl, ctx) => {
            if (typeof comp === 'function' && !isVueComponentDefinition(comp)) {
              return (comp as RedDokiaViewMountHandler)(containerEl, ctx);
            }
          },
          onSync: () => {
            if (engineRef.value) {
              mountedEntries.value = engineRef.value.getMountedViewEntries();
              syncTick.value += 1;
            }
          },
        });
        Object.assign(exposedTarget, engine.controller);
        engineRef.value = engine;
        mountedEntries.value = engine.getMountedViewEntries();
        syncTick.value += 1;
      });

      watch(
        () => [
          props.views,
          props.layout,
          props.theme,
          props.panelShape,
          props.themeTokens,
          props.themes,
          props.locale,
          props.localeStrings,
          props.className,
          props.style,
          props.groupActions,
          props.tabContextMenu,
          props.onBeforeCloseView,
          props.popoutFavicon,
          props.onExternalNativeDrop,
        ],
        () => {
          if (engineRef.value) {
            engineRef.value.setOptions(buildOptions());
          }
        }
      );

      onBeforeUnmount(() => {
        if (engineRef.value) {
          engineRef.value.destroy();
          engineRef.value = null;
        }
        mountedEntries.value = [];
      });

      expose(
        new Proxy(exposedTarget, {
          get(target, prop, receiver) {
            if (prop in target) {
              return Reflect.get(target, prop, receiver);
            }
            const ctrl = engineRef.value?.controller as
              | Record<string | symbol, any>
              | undefined;
            if (ctrl && prop in ctrl) {
              return ctrl[prop];
            }
            return Reflect.get(target, prop, receiver);
          },
          has(target, prop) {
            if (prop in target) return true;
            const ctrl = engineRef.value?.controller as
              | Record<string | symbol, any>
              | undefined;
            return Boolean(ctrl && prop in ctrl);
          },
        }) as unknown as RedDokiaVueExpose
      );

      return () => {
        // Subscribe to syncTick so slot teleports re-evaluate when layout state updates.
        void syncTick.value;
        const teleports: any[] = [];
        const entries = mountedEntries.value;
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const comp = entry.renderProps.viewSchema?.component;
          if (comp && isVueComponentDefinition(comp)) {
            ensureVueViewComponentProps(comp);
            teleports.push(
              h(
                Teleport,
                { to: entry.hostEl, key: entry.viewId },
                [h(comp, entry.renderProps)]
              )
            );
          }
        }

        const engine = engineRef.value;
        if (engine) {
          const topLeftSlot = slots['top-bar-left'];
          const topLeftComp = engine.getActiveTopBarSchema()?.left;
          if (topLeftSlot || isVueComponentDefinition(topLeftComp)) {
            const topLeftEl = engine.getCustomTopBarLeftElement();
            if (topLeftEl) {
              const slotProps = {
                controller: engine.controller,
                layoutState: engine.getLayoutState(),
              };
              if (topLeftSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: topLeftEl, key: 'topbar-left' },
                    topLeftSlot(slotProps)
                  )
                );
              } else if (topLeftComp) {
                ensureVueViewComponentProps(topLeftComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: topLeftEl, key: 'topbar-left' },
                    [h(topLeftComp as any, slotProps)]
                  )
                );
              }
            }
          }

          const topRightSlot = slots['top-bar-right'];
          const topRightComp = engine.getActiveTopBarSchema()?.right;
          if (topRightSlot || isVueComponentDefinition(topRightComp)) {
            const topRightEl = engine.getCustomTopBarRightElement();
            if (topRightEl) {
              const slotProps = {
                controller: engine.controller,
                layoutState: engine.getLayoutState(),
              };
              if (topRightSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: topRightEl, key: 'topbar-right' },
                    topRightSlot(slotProps)
                  )
                );
              } else if (topRightComp) {
                ensureVueViewComponentProps(topRightComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: topRightEl, key: 'topbar-right' },
                    [h(topRightComp as any, slotProps)]
                  )
                );
              }
            }
          }

          const statusLeftSlot = slots['status-bar-left'];
          const statusLeftComp =
            engine.getActiveStatusBarSchema()?.left;
          if (statusLeftSlot || isVueComponentDefinition(statusLeftComp)) {
            const statusLeftEl = engine.getCustomStatusBarLeftElement();
            if (statusLeftEl) {
              const slotProps = {
                controller: engine.controller,
                layoutState: engine.getLayoutState(),
              };
              if (statusLeftSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: statusLeftEl, key: 'statusbar-left' },
                    statusLeftSlot(slotProps)
                  )
                );
              } else if (statusLeftComp) {
                ensureVueViewComponentProps(statusLeftComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: statusLeftEl, key: 'statusbar-left' },
                    [h(statusLeftComp as any, slotProps)]
                  )
                );
              }
            }
          }

          const statusRightSlot = slots['status-bar-right'];
          const statusRightComp =
            engine.getActiveStatusBarSchema()?.right;
          if (statusRightSlot || isVueComponentDefinition(statusRightComp)) {
            const statusRightEl = engine.getCustomStatusBarRightElement();
            if (statusRightEl) {
              const slotProps = {
                controller: engine.controller,
                layoutState: engine.getLayoutState(),
              };
              if (statusRightSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: statusRightEl, key: 'statusbar-right' },
                    statusRightSlot(slotProps)
                  )
                );
              } else if (statusRightComp) {
                ensureVueViewComponentProps(statusRightComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: statusRightEl, key: 'statusbar-right' },
                    [h(statusRightComp as any, slotProps)]
                  )
                );
              }
            }
          }

          const emptyContentsSlot = slots['empty-contents'];
          const emptyContentsComp =
            engine.getActiveEmptyContentsRenderer();
          if (
            emptyContentsSlot ||
            isVueComponentDefinition(emptyContentsComp)
          ) {
            for (const [groupId, hostEl] of engine
              .getCustomEmptyContentsSlots()
              .entries()) {
              if (emptyContentsSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: hostEl, key: `empty:${groupId}` },
                    emptyContentsSlot({ controller: engine.controller })
                  )
                );
              } else if (emptyContentsComp) {
                ensureVueViewComponentProps(emptyContentsComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: hostEl, key: `empty:${groupId}` },
                    [
                      h(emptyContentsComp as any, {
                        controller: engine.controller,
                      }),
                    ]
                  )
                );
              }
            }
          }

          const groupActionsSlot = slots['group-actions'];
          for (const [
            groupId,
            { hostEl, props: actionProps, renderer },
          ] of engine.getCustomGroupActionsSlots().entries()) {
            if (isVueComponentDefinition(renderer)) {
              ensureVueViewComponentProps(renderer);
              teleports.push(
                h(
                  Teleport,
                  { to: hostEl, key: `group-actions:${groupId}` },
                  [h(renderer as any, actionProps)]
                )
              );
            } else if (groupActionsSlot) {
              teleports.push(
                h(
                  Teleport,
                  { to: hostEl, key: `group-actions:${groupId}` },
                  groupActionsSlot(actionProps)
                )
              );
            }
          }
        }

        return h(
          'div',
          {
            class: 'reddokia-vue-host',
            style: {
              width: '100%',
              height: '100%',
              flex: '1 1 0%',
              minWidth: '0',
              minHeight: '0',
              display: 'flex',
              position: 'relative',
            },
          },
          [
            h('div', {
              ref: containerRef,
              class: 'reddokia-vue-stage',
              style: {
                width: '100%',
                height: '100%',
                flex: '1 1 0%',
                minWidth: '0',
                minHeight: '0',
                display: 'flex',
                position: 'relative',
              },
            }),
            ...teleports,
          ]
        );
      };
    },
  }) as unknown as RedDokiaVueComponent;


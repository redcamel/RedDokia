import {
  Teleport,
  defineComponent,
  h,
  onBeforeUnmount,
  onMounted,
  ref,
  shallowRef,
  watch,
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
  RedDokiaViewSchema,
} from '../core/types';
import { RedDokia as RedDokiaCore } from '../core/RedDokiaEngine';

/**
 * Exposed public instance methods on `<RedDokia ref="dockRef" />` in Vue 3.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.value?.openView(...)`) as well as `.controller`.
 *
 * @ko Vue 3에서 `<RedDokia ref="dockRef" />`를 통해 접근할 수 있는 컨트롤러 노출 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaVueExpose extends RedDokiaController {
  readonly controller: RedDokiaController | null;
}

/**
 * Type definition for the Vue 3 `<RedDokia />` component.
 *
 * @ko Vue 3 `<RedDokia />` 컴포넌트 타입 정의입니다.
 */
export interface RedDokiaVueComponent {
  name: string;
  props: string[];
  emits: string[];
  setup(
    props: Record<string, any>,
    ctx: {
      slots: Record<string, ((...args: any[]) => any) | undefined>;
      expose: (exposed: RedDokiaVueExpose) => void;
      emit: (event: string, ...args: any[]) => void;
    }
  ): () => any;
}

/**
 * Checks whether a `viewSpec.component` value is a Vue component definition
 * (an object with `setup` / `render` / `template` / `__name`, or a 0/1-arg functional component)
 * vs. a 2-argument Vanilla DOM mount callback `(container, ctx) => ...`.
 *
 * @ko `viewSpec.component`가 Vue 컴포넌트 정의인지 또는 2인자 Vanilla DOM 마운트 함수(`(container, ctx) => ...`)인지 판별합니다.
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
  'viewSpec',
  'groupId',
  'isActive',
  'visible',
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
 * Normalizes `RedDokiaViewSchema[]` for the Vue adapter so that Vue component definitions
 * accept standard `RedDokiaViewRenderProps` without triggering extraneous attribute warnings.
 *
 * @ko `viewsSchema.ts` 배열의 Vue 컴포넌트가 표준 `RedDokiaViewRenderProps`를 수용하도록 정규화합니다.
 */
export function normalizeVueViews(
  views: RedDokiaProps['views'] | undefined
): RedDokiaProps['views'] {
  if (!views) return [];
  if (Array.isArray(views)) {
    return views.map((spec) => {
      if (spec.component && isVueComponentDefinition(spec.component)) {
        ensureVueViewComponentProps(spec.component);
      }
      return spec;
    });
  }
  const out: Record<string, RedDokiaViewSchema> = {};
  for (const [key, spec] of Object.entries(views)) {
    if (spec.component && isVueComponentDefinition(spec.component)) {
      ensureVueViewComponentProps(spec.component);
    }
    out[key] = spec;
  }
  return out;
}

const VUE_PROP_KEYS = [
  'views',
  'layout',
  'onLayoutChange',
  'onBeforeCloseView',
  'onViewResize',
  'onReady',
  'getTabContextMenuItems',
  'tabContextMenuMode',
  'defaultThemeId',
  'customTheme',
  'locale',
  'localeStrings',
  'storageKey',
  'className',
  'style',
  'renderGroupActions',
  'injectStyles',
  'styleNonce',
  'onExternalNativeDrop',
];

function createRedDokiaVueComponent(
  componentName: string
): RedDokiaVueComponent {
  return defineComponent({
    name: componentName,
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

      const extractTopBarRenderLeft = (layout: unknown) =>
        layout &&
        typeof layout === 'object' &&
        'topBar' in layout &&
        typeof (layout as any).topBar === 'object' &&
        (layout as any).topBar !== null
          ? (layout as any).topBar.renderLeft
          : undefined;

      const extractTopBarRenderRight = (layout: unknown) =>
        layout &&
        typeof layout === 'object' &&
        'topBar' in layout &&
        typeof (layout as any).topBar === 'object' &&
        (layout as any).topBar !== null
          ? (layout as any).topBar.renderRight
          : undefined;

      const extractStatusBarRenderLeft = (layout: unknown) =>
        layout &&
        typeof layout === 'object' &&
        'statusBar' in layout &&
        typeof (layout as any).statusBar === 'object' &&
        (layout as any).statusBar !== null
          ? (layout as any).statusBar.renderLeft
          : undefined;

      const extractStatusBarRenderRight = (layout: unknown) =>
        layout &&
        typeof layout === 'object' &&
        'statusBar' in layout &&
        typeof (layout as any).statusBar === 'object' &&
        (layout as any).statusBar !== null
          ? (layout as any).statusBar.renderRight
          : undefined;

      const extractEmptyContentsRenderer = (layout: unknown): unknown => {
        if (!layout || typeof layout !== 'object') return undefined;
        if (
          'renderEmptyContents' in layout &&
          (layout as any).renderEmptyContents
        ) {
          return (layout as any).renderEmptyContents;
        }
        if ('contents' in layout) {
          const contentsVal = (layout as any).contents;
          if (
            contentsVal &&
            typeof contentsVal === 'object' &&
            !Array.isArray(contentsVal) &&
            'renderEmptyContents' in contentsVal &&
            contentsVal.renderEmptyContents
          ) {
            return contentsVal.renderEmptyContents;
          }
        }
        return undefined;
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
          onViewResize: (evt: RedDokiaResizeEvent) => {
            props.onViewResize?.(evt);
            emit('viewResize', evt);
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
          hasRenderTopBarLeft: () =>
            Boolean(slots['top-bar-left']) ||
            isVueComponentDefinition(
              engineRef.value?.getActiveTopBarSpec()?.renderLeft ??
                extractTopBarRenderLeft(props.layout)
            ),
          hasRenderTopBarRight: () =>
            Boolean(slots['top-bar-right']) ||
            isVueComponentDefinition(
              engineRef.value?.getActiveTopBarSpec()?.renderRight ??
                extractTopBarRenderRight(props.layout)
            ),
          hasRenderStatusBarLeft: () =>
            Boolean(slots['status-bar-left']) ||
            isVueComponentDefinition(
              engineRef.value?.getActiveStatusBarSpec()?.renderLeft ??
                extractStatusBarRenderLeft(props.layout)
            ),
          hasRenderStatusBarRight: () =>
            Boolean(slots['status-bar-right']) ||
            isVueComponentDefinition(
              engineRef.value?.getActiveStatusBarSpec()?.renderRight ??
                extractStatusBarRenderRight(props.layout)
            ),
          hasRenderEmptyContents: () =>
            Boolean(slots['empty-contents']) ||
            isVueComponentDefinition(
              engineRef.value?.getActiveEmptyContentsRenderer() ??
                extractEmptyContentsRenderer(props.layout)
            ),
          hasRenderGroupActions: () =>
            Boolean(slots['group-actions']) ||
            isVueComponentDefinition(props.renderGroupActions),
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
          props.defaultThemeId,
          props.customTheme,
          props.locale,
          props.localeStrings,
          props.className,
          props.style,
          props.renderGroupActions,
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
        // Track syncTick so scoped slot teleports re-evaluate when layout changes
        void syncTick.value;
        const teleports: any[] = [];
        const entries = mountedEntries.value;
        for (let i = 0; i < entries.length; i++) {
          const entry = entries[i];
          const comp = entry.renderProps.viewSpec?.component;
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
          const topLeftComp = engine.getActiveTopBarSpec()?.renderLeft;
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
          const topRightComp = engine.getActiveTopBarSpec()?.renderRight;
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
            engine.getActiveStatusBarSpec()?.renderLeft;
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
            engine.getActiveStatusBarSpec()?.renderRight;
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
          const groupActionsComp = props.renderGroupActions;
          if (
            groupActionsSlot ||
            isVueComponentDefinition(groupActionsComp)
          ) {
            for (const [groupId, { hostEl, props: actionProps }] of engine
              .getCustomGroupActionsSlots()
              .entries()) {
              if (groupActionsSlot) {
                teleports.push(
                  h(
                    Teleport,
                    { to: hostEl, key: `group-actions:${groupId}` },
                    groupActionsSlot(actionProps)
                  )
                );
              } else if (groupActionsComp) {
                ensureVueViewComponentProps(groupActionsComp);
                teleports.push(
                  h(
                    Teleport,
                    { to: hostEl, key: `group-actions:${groupId}` },
                    [h(groupActionsComp as any, actionProps)]
                  )
                );
              }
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
  });
}

/**
 * Primary Vue 3 `<RedDokia />` component.
 * Accepts the exact same `layout` and `views` schemas as React, Svelte, and Vanilla.
 *
 * @ko Vue 3용 `<RedDokia />` 메인 컴포넌트입니다. React, Svelte, Vanilla와 100% 동일한 `layout` 및 `views` 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaVueComponent =
  createRedDokiaVueComponent('RedDokia');

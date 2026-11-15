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
  RedDokiaInstance,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaOptions,
  RedDokiaResizeEvent,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
  RedDokiaViewSpec,
} from '../core/types';
import { RedDokiaEngine } from '../core/RedDokiaEngine';

/**
 * Props accepted by the Vue `<RedDokia />` and `<RedDokiaGrid />` components.
 * Matches the universal RedDokia options interface 1:1.
 *
 * @ko Vue `<RedDokia />` 및 `<RedDokiaGrid />` 컴포넌트가 수용하는 속성 인터페이스입니다. React 및 Vanilla 옵션과 100% 동일합니다.
 */
export interface RedDokiaVueProps extends RedDokiaOptions {}

/**
 * Exposed public instance methods on `<RedDokia ref="dockRef" />` in Vue 3.
 * Directly exposes all {@link RedDokiaController} methods (`dockRef.value?.openView(...)`) as well as `.controller`.
 *
 * @ko Vue 3에서 `<RedDokia ref="dockRef" />`를 통해 접근할 수 있는 컨트롤러 노출 인터페이스입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaVueExpose extends RedDokiaController {
  readonly controller: RedDokiaController | null;
  getController(): RedDokiaController | null;
}

/**
 * Type definition for the Vue 3 `<RedDokia />` component.
 *
 * @ko Vue 3 `<RedDokia />` 및 `<RedDokiaGrid />` 컴포넌트 타입 정의입니다.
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
 * Normalizes `RedDokiaViewSchema[]` for the Vue adapter so that:
 * - Standard 2-arg Vanilla mount functions `(container, ctx) => ...` in `spec.component` are routed to `spec.mount`.
 * - Vue component definitions remain on `spec.component` to be rendered via Vue `<Teleport>` into the persistent `hostEl`.
 *
 * @ko `viewsSchema.ts` 배열을 정규화하여, 2인자 Vanilla 마운트 함수는 `spec.mount`로 연결하고 Vue 컴포넌트는 영구 `hostEl` 내부로 `<Teleport>` 렌더링되도록 분류합니다.
 */
export function normalizeVueViews(
  views: RedDokiaOptions['views'] | undefined
): RedDokiaOptions['views'] {
  if (!views) return [];
  if (Array.isArray(views)) {
    return views.map((spec) => {
      if (
        !spec.mount &&
        typeof spec.component === 'function' &&
        spec.component.length >= 2
      ) {
        return {
          ...spec,
          mount: spec.component as RedDokiaViewMountHandler,
        };
      }
      if (spec.component) {
        ensureVueViewComponentProps(spec.component);
      }
      return spec;
    });
  }
  const out: Record<string, RedDokiaViewSpec> = {};
  for (const [key, spec] of Object.entries(views)) {
    if (
      !spec.mount &&
      typeof spec.component === 'function' &&
      spec.component.length >= 2
    ) {
      out[key] = {
        ...spec,
        mount: spec.component as RedDokiaViewMountHandler,
      };
    } else {
      if (spec.component) {
        ensureVueViewComponentProps(spec.component);
      }
      out[key] = spec;
    }
  }
  return out;
}

const VUE_PROP_KEYS = [
  'views',
  'defaultLayout',
  'onLayoutChange',
  'onBeforeCloseView',
  'onViewResize',
  'onRenameView',
  'onDuplicateView',
  'onReady',
  'onready',
  'onlayoutchange',
  'onviewresize',
  'onrenameview',
  'onbeforecloseview',
  'getTabContextMenuItems',
  'renderTab',
  'renderGroupHeaderActions',
  'renderTopBarRight',
  'renderStatusBarRight',
  'renderEmptyCenter',
  'mountTab',
  'mountGroupHeaderActions',
  'mountTopBarRight',
  'mountStatusBarRight',
  'mountEmptyCenter',
  'defaultThemeId',
  'defaultActiveGroupId',
  'themes',
  'customTheme',
  'locale',
  'localeStrings',
  'storageKey',
  'storageVersion',
  'title',
  'logoText',
  'showTopBar',
  'showEdgeBars',
  'showLeftEdgeBar',
  'showRightEdgeBar',
  'showStatusBar',
  'showGroupHeaderActions',
  'enableShortcuts',
  'commands',
  'presets',
  'responsiveCollapse',
  'edgeDrawerSlots',
  'className',
  'style',
];

function createRedDokiaVueComponent(
  componentName: string,
  gridPreset = false
): RedDokiaVueComponent {
  return defineComponent({
    name: componentName,
    props: VUE_PROP_KEYS,
    emits: ['ready', 'layoutChange', 'viewResize', 'renameView'],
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
      const engineRef = shallowRef<RedDokiaEngine | null>(null);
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
        getController() {
          return engineRef.value?.controller ?? null;
        },
      };

      const getSlot = (kebab: string, camel?: string) =>
        slots[kebab] ?? (camel ? slots[camel] : undefined);

      const buildOptions = (): RedDokiaOptions => {
        return {
          ...(props as Partial<RedDokiaOptions>),
          views: normalizeVueViews(
            props.views as RedDokiaOptions['views']
          ),
          defaultLayout: props.defaultLayout as RedDokiaLayoutSchema | undefined,
          showTopBar:
            (props.showTopBar as boolean | undefined) ??
            (gridPreset ? false : undefined),
          showEdgeBars:
            (props.showEdgeBars as boolean | undefined) ??
            (gridPreset ? false : undefined),
          showStatusBar:
            (props.showStatusBar as boolean | undefined) ??
            (gridPreset ? false : undefined),
          onReady: (ctrl: RedDokiaController) => {
            Object.assign(exposedTarget, ctrl);
            props.onReady?.(ctrl);
            props.onready?.(ctrl);
            emit('ready', ctrl);
          },
          onLayoutChange: (nextState: RedDokiaLayoutState) => {
            props.onLayoutChange?.(nextState);
            props.onlayoutchange?.(nextState);
            emit('layoutChange', nextState);
          },
          onViewResize: (evt: RedDokiaResizeEvent) => {
            props.onViewResize?.(evt);
            props.onviewresize?.(evt);
            emit('viewResize', evt);
          },
          onRenameView: (viewId: string, newTitle: string) => {
            props.onRenameView?.(viewId, newTitle);
            props.onrenameview?.(viewId, newTitle);
            emit('renameView', viewId, newTitle);
          },
        };
      };

      onMounted(() => {
        ensureRedDokiaStyles();
        const el = containerRef.value;
        if (!el) return;

        const engine = new RedDokiaEngine(el, buildOptions(), {
          hasRenderTab: () => Boolean(getSlot('tab')),
          hasRenderGroupHeaderActions: () =>
            Boolean(getSlot('group-header-actions', 'groupHeaderActions')),
          hasRenderTopBarRight: () =>
            Boolean(getSlot('top-bar-right', 'topBarRight')),
          hasRenderStatusBarRight: () =>
            Boolean(getSlot('status-bar-right', 'statusBarRight')),
          hasRenderEmptyCenter: () =>
            Boolean(getSlot('empty-center', 'emptyCenter')),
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
          props.defaultLayout,
          props.defaultThemeId,
          props.customTheme,
          props.themes,
          props.locale,
          props.localeStrings,
          props.title,
          props.logoText,
          props.showTopBar,
          props.showEdgeBars,
          props.showLeftEdgeBar,
          props.showRightEdgeBar,
          props.showStatusBar,
          props.showGroupHeaderActions,
          props.className,
          props.style,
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
          if (
            comp &&
            !entry.renderProps.viewSpec?.mount &&
            isVueComponentDefinition(comp)
          ) {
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
          const tabSlot = getSlot('tab');
          if (tabSlot) {
            for (const { key, hostEl, props: tabProps } of engine
              .getCustomTabSlots()
              .values()) {
              teleports.push(
                h(
                  Teleport,
                  { to: hostEl, key: `tab:${key}` },
                  tabSlot(tabProps)
                )
              );
            }
          }

          const headerSlot = getSlot(
            'group-header-actions',
            'groupHeaderActions'
          );
          if (headerSlot) {
            for (const { groupId, hostEl, props: headerProps } of engine
              .getCustomHeaderSlots()
              .values()) {
              teleports.push(
                h(
                  Teleport,
                  { to: hostEl, key: `hdr:${groupId}` },
                  headerSlot(headerProps)
                )
              );
            }
          }

          const topRightSlot = getSlot('top-bar-right', 'topBarRight');
          if (topRightSlot) {
            const topRightEl = engine.getCustomTopBarRightElement();
            if (topRightEl) {
              teleports.push(
                h(
                  Teleport,
                  { to: topRightEl, key: 'topbar-right' },
                  topRightSlot({ controller: engine.controller })
                )
              );
            }
          }

          const statusRightSlot = getSlot(
            'status-bar-right',
            'statusBarRight'
          );
          if (statusRightSlot) {
            const statusRightEl = engine.getCustomStatusBarRightElement();
            if (statusRightEl) {
              teleports.push(
                h(
                  Teleport,
                  { to: statusRightEl, key: 'statusbar-right' },
                  statusRightSlot({ controller: engine.controller })
                )
              );
            }
          }

          const emptyCenterSlot = getSlot('empty-center', 'emptyCenter');
          if (emptyCenterSlot) {
            for (const [groupId, hostEl] of engine
              .getCustomEmptyCenterSlots()
              .entries()) {
              teleports.push(
                h(
                  Teleport,
                  { to: hostEl, key: `empty:${groupId}` },
                  emptyCenterSlot({ controller: engine.controller })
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
  });
}

/**
 * Primary Vue 3 `<RedDokia />` component.
 * Accepts the exact same `defaultLayout` and `views` schemas as React, Svelte, and Vanilla.
 *
 * @ko Vue 3용 `<RedDokia />` 메인 컴포넌트입니다. React, Svelte, Vanilla와 100% 동일한 `defaultLayout` 및 `views` 스키마를 사용합니다.
 */
export const RedDokia: RedDokiaVueComponent =
  createRedDokiaVueComponent('RedDokia');

/**
 * Pure Grid preset Vue 3 `<RedDokiaGrid />` component (`chrome="none"` by default).
 *
 * @ko 상단바·상태바를 제외한 순수 그리드 프리셋(`chrome="none"`)이 기본 적용된 Vue 3 `<RedDokiaGrid />` 컴포넌트입니다.
 */
export const RedDokiaGrid: RedDokiaVueComponent = createRedDokiaVueComponent(
  'RedDokiaGrid',
  true
);

/**
 * Imperative helper to mount a RedDokia instance inside a Vue ref element or DOM container.
 *
 * @ko Vue 템플릿 ref 엘리먼트 또는 일반 DOM 컨테이너에 RedDokia 인스턴스를 직접 마운트하는 헬퍼 함수입니다.
 */
export function createRedDokiaVue(
  container: HTMLElement,
  options: RedDokiaVueProps
): RedDokiaInstance {
  ensureRedDokiaStyles();
  return new RedDokiaEngine(container, {
    ...options,
    views: normalizeVueViews(options.views || []),
  });
}

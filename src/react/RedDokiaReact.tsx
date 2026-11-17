import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { ensureRedDokiaStyles } from '../core/styles/ensureRedDokiaStyles';
import type {
  RedDokiaController,
  RedDokiaOptions,
  RedDokiaProps,
  RedDokiaSlotRenderProps,
  RedDokiaTabRenderProps,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from '../core/types';
import { RedDokia as RedDokiaCore } from '../core/RedDokiaEngine';
import { RedDokiaStore } from '../core/RedDokiaStore';
import { ViewIcon } from './ViewIcon';

// Isolates hook state inside custom renderTab callbacks
const TabRenderHost: React.FC<{
  renderTab: (props: RedDokiaTabRenderProps) => React.ReactNode;
  tabProps: RedDokiaTabRenderProps;
}> = ({ renderTab, tabProps }) => <>{renderTab(tabProps)}</>;

// Hosts framework-agnostic DOM mount(container, props) views inside React portals
const ViewMountHost: React.FC<{
  mountFn: RedDokiaViewMountHandler<any>;
  renderProps: any;
}> = ({ mountFn, renderProps }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lifecycleRef = useRef<RedDokiaViewLifecycle<any> | null>(null);
  const latestPropsRef = useRef(renderProps);
  latestPropsRef.current = renderProps;

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    el.innerHTML = '';
    const res = mountFn(el, latestPropsRef.current);
    if (typeof res === 'function') {
      lifecycleRef.current = { unmount: res };
    } else if (res && typeof res === 'object') {
      lifecycleRef.current = res;
    } else {
      lifecycleRef.current = null;
    }
    return () => {
      try {
        lifecycleRef.current?.unmount?.();
      } catch {
        // Ignore cleanup errors
      }
      lifecycleRef.current = null;
    };
  }, [mountFn]);

  useEffect(() => {
    try {
      lifecycleRef.current?.update?.(renderProps);
    } catch {
      // Ignore update errors
    }
  }, [renderProps]);

  return (
    <div
      ref={containerRef}
      style={{ width: '100%', height: '100%' }}
    />
  );
};

interface CustomIconSlotEntry {
  hostEl: HTMLElement;
  iconValue: unknown;
  className: string;
}

/**
 * Primary docking workbench component orchestrating the grid stage, edge bars, floating windows, and Zero-Unmount view portals.
 * Powered by the universal `RedDokiaEngine` core and React `createPortal` slots.
 *
 * @ko 그리드 스테이지, 외곽 EdgeBar, 플로팅 윈도우, Zero-Unmount 뷰 포털 전체를 통합 제어하는 메인 도킹 워크벤치 컴포넌트입니다.
 *
 * @remarks
 * Mounts stateful view instances into persistent host DOM elements managed by `RedDokiaEngine` so splitting, docking, floating, and browser pop-outs never unmount active views.
 * @ko @remarks
 * `RedDokiaEngine`이 관리하는 영구 호스트 DOM 엘리먼트에 상태형 뷰 인스턴스를 포털 마운트하여 분할·도킹·플로팅·팝아웃 전환 시에도 뷰 언마운트가 발생하지 않습니다.
 */
export const RedDokia = forwardRef<RedDokiaController, RedDokiaProps>(
  function RedDokia(props, ref) {
    const hostRef = useRef<HTMLDivElement | null>(null);
    const engineRef = useRef<RedDokiaCore | null>(null);
    const latestPropsRef = useRef<RedDokiaProps>(props);
    latestPropsRef.current = props;

    const customIconSlotsRef = useRef<Map<number, CustomIconSlotEntry>>(
      new Map()
    );
    const nextIconSlotIdRef = useRef(1);

    const [, setSyncTick] = useState(0);

    const isReactSlotCallback = (fn: unknown): boolean =>
      typeof fn === 'function' && (fn as (...args: any[]) => any).length < 2;

    const extractTopBarRenderRight = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'topBar' in layout &&
      typeof layout.topBar === 'object' &&
      layout.topBar !== null
        ? layout.topBar.renderRight
        : undefined;

    const extractStatusBarRenderRight = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'statusBar' in layout &&
      typeof layout.statusBar === 'object' &&
      layout.statusBar !== null
        ? layout.statusBar.renderRight
        : undefined;

    const buildEngineOptions = (p: RedDokiaProps): RedDokiaOptions => {
      const {
        views,
        layout,
        defaultThemeId,
        defaultActiveGroupId,
        themes,
        customTheme,
        locale,
        localeStrings,
        storageKey,
        storageVersion,
        showGroupHeaderActions,
        enableShortcuts,
        commands,
        presets,
        responsiveCollapse,
        className,
        style,
        renderTab,
        renderGroupHeaderActions,
        renderEmptyContents,
        onDuplicateView,
      } = p;
      return {
        views,
        layout,
        defaultThemeId,
        defaultActiveGroupId,
        themes,
        customTheme,
        locale,
        localeStrings,
        storageKey,
        storageVersion,
        showGroupHeaderActions,
        enableShortcuts,
        commands,
        presets,
        responsiveCollapse,
        className,
        style,
        renderTab,
        renderGroupHeaderActions,
        renderEmptyContents,
        onReady: (ctrl) => {
          latestPropsRef.current.onReady?.(ctrl);
        },
        onLayoutChange: (nextState) => {
          latestPropsRef.current.onLayoutChange?.(nextState);
        },
        onViewResize: (evt) => {
          latestPropsRef.current.onViewResize?.(evt);
        },
        onBeforeCloseView: (viewId, spec) => {
          const guard = latestPropsRef.current.onBeforeCloseView;
          return guard ? guard(viewId, spec) : true;
        },
        onRenameView: (viewId, newTitle) => {
          latestPropsRef.current.onRenameView?.(viewId, newTitle);
        },
        onDuplicateView: onDuplicateView
          ? (sourceViewId, groupId, direction) =>
              latestPropsRef.current.onDuplicateView?.(
                sourceViewId,
                groupId,
                direction
              )
          : undefined,
        getTabContextMenuItems: (ctx) =>
          latestPropsRef.current.getTabContextMenuItems?.(ctx) ?? [],
      };
    };

    useLayoutEffect(() => {
      ensureRedDokiaStyles();
      const container = hostRef.current;
      if (!container) return;

      const engine = new RedDokiaCore(
        container,
        buildEngineOptions(latestPropsRef.current),
        {
          hasRenderTab: () =>
            isReactSlotCallback(latestPropsRef.current.renderTab),
          hasRenderGroupHeaderActions: () =>
            isReactSlotCallback(
              latestPropsRef.current.renderGroupHeaderActions
            ),
          hasRenderTopBarRight: () =>
            isReactSlotCallback(
              engineRef.current?.store.getActiveTopBarSpec()?.renderRight ??
                extractTopBarRenderRight(latestPropsRef.current.layout)
            ),
          hasRenderStatusBarRight: () =>
            isReactSlotCallback(
              engineRef.current?.store.getActiveStatusBarSpec()?.renderRight ??
                extractStatusBarRenderRight(latestPropsRef.current.layout)
            ),
          hasRenderEmptyContents: () =>
            isReactSlotCallback(latestPropsRef.current.renderEmptyContents),
          customIconBridge: (slotEl, iconValue, className) => {
            const id = nextIconSlotIdRef.current++;
            customIconSlotsRef.current.set(id, {
              hostEl: slotEl,
              iconValue,
              className,
            });
            return () => {
              customIconSlotsRef.current.delete(id);
            };
          },
          onSync: () => {
            setSyncTick((t) => t + 1);
          },
        }
      );

      engineRef.current = engine;
      setSyncTick((t) => t + 1);

      return () => {
        customIconSlotsRef.current.clear();
        engine.destroy();
        engineRef.current = null;
      };
    }, []);

    useEffect(() => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.setOptions(buildEngineOptions(props));
    }, [
      props.views,
      props.layout,
      props.defaultThemeId,
      props.customTheme,
      props.themes,
      props.locale,
      props.localeStrings,
      props.showGroupHeaderActions,
      props.enableShortcuts,
      props.commands,
      props.presets,
      props.responsiveCollapse,
      props.className,
      props.style,
      props.renderTab,
      props.renderGroupHeaderActions,
      props.renderEmptyContents,
      props.onDuplicateView,
    ]);

    useImperativeHandle(
      ref,
      () =>
        engineRef.current
          ? engineRef.current.controller
          : (new Proxy({} as RedDokiaController, {
              get(_target, prop) {
                const ctrl = engineRef.current?.controller;
                if (!ctrl) return () => {};
                const val = (ctrl as unknown as Record<string | symbol, unknown>)[
                  prop
                ];
                return typeof val === 'function' ? val.bind(ctrl) : val;
              },
            }) as RedDokiaController),
      []
    );

    const engine = engineRef.current;
    const portals: React.ReactPortal[] = [];
    const ssrFallbackNodes: React.ReactNode[] = [];

    if (engine) {
      const localeStrings = engine.store.getLocaleStrings();

      // 1. Mounted Views (Zero-Unmount Portals)
      const mountedViews = engine.getMountedViewEntries();
      for (let i = 0; i < mountedViews.length; i++) {
        const { viewId, hostEl, renderProps } = mountedViews[i];
        const spec = renderProps.viewSpec;
        const ViewComponent = spec?.component;
        const isMountComponent = Boolean(
          typeof ViewComponent === 'function' &&
            ViewComponent.length >= 2 &&
            !(ViewComponent as { prototype?: { isReactComponent?: unknown } })
              .prototype?.isReactComponent
        );
        const ReactViewComponent = ViewComponent as
          | React.ComponentType<RedDokiaViewRenderProps>
          | undefined;

        let viewNode: React.ReactNode = null;
        if (isMountComponent) {
          viewNode = (
            <ViewMountHost
              mountFn={ViewComponent as RedDokiaViewMountHandler}
              renderProps={renderProps}
            />
          );
        } else if (ReactViewComponent) {
          viewNode = <ReactViewComponent {...renderProps} />;
        }

        if (viewNode !== null) {
          portals.push(createPortal(viewNode, hostEl, `view:${viewId}`));
        }
      }

      // 2. Custom Tab Slots (`renderTab`)
      if (isReactSlotCallback(props.renderTab)) {
        const renderTabFn = props.renderTab as (
          props: RedDokiaTabRenderProps
        ) => React.ReactNode;
        for (const { key, hostEl, props: tabBase } of engine
          .getCustomTabSlots()
          .values()) {
          const {
            viewSpec: v,
            group,
            isPreview,
            viewId,
            togglePin,
            close,
          } = tabBase;
          const groupLocked = Boolean(group?.locked);
          const isClosable =
            v?.closable !== false && !v?.pinned && !groupLocked;

          const defaultTabNode = (
            <span className="rd-tab__content">
              <ViewIcon name={v?.icon} className="rd-tab__icon" />
              <span
                className={`rd-tab__title ${
                  isPreview ? 'rd-tab__title--preview' : ''
                }`}
              >
                {v?.title || viewId}
              </span>
              {v?.badge !== undefined && v.badge !== '' && (
                <span className="rd-tab-badge">{v.badge}</span>
              )}
              {v?.pinned ? (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    togglePin();
                  }}
                  title={
                    localeStrings.pinnedTooltip ||
                    '고정됨 (클릭하여 고정 해제)'
                  }
                  className="rd-tab__btn rd-tab__btn--pin"
                >
                  <ViewIcon name="Pin" className="rd-icon-xs" />
                </button>
              ) : v?.dirty ? (
                isClosable ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      close();
                    }}
                    title={
                      localeStrings.dirtyClosableTooltip ||
                      '저장되지 않은 변경사항 (클릭하여 닫기)'
                    }
                    className="rd-tab__btn rd-tab__btn--dirty"
                  >
                    <span className="rd-tab__dirty-dot" />
                    <ViewIcon name="X" className="rd-tab__dirty-close-icon" />
                  </button>
                ) : (
                  <span
                    title={
                      localeStrings.dirtyTooltip || '저장되지 않은 변경사항'
                    }
                    className="rd-tab__btn"
                  >
                    <span className="rd-tab__dirty-dot" />
                  </span>
                )
              ) : (
                isClosable && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      close();
                    }}
                    title={localeStrings.closeTabTooltip || '탭 닫기'}
                    className="rd-tab__btn rd-tab__btn--close"
                  >
                    <ViewIcon name="X" className="rd-icon-sm" />
                  </button>
                )
              )}
            </span>
          );

          const fullTabProps: RedDokiaTabRenderProps = {
            ...tabBase,
            defaultTab: defaultTabNode,
          };

          portals.push(
            createPortal(
              <TabRenderHost
                renderTab={renderTabFn}
                tabProps={fullTabProps}
              />,
              hostEl,
              `tab:${key}`
            )
          );
        }
      }

      // 3. Custom Group Header Actions (`renderGroupHeaderActions`)
      if (isReactSlotCallback(props.renderGroupHeaderActions)) {
        const renderGroupHeaderFn = props.renderGroupHeaderActions as (
          p: any
        ) => React.ReactNode;
        for (const { groupId, hostEl, props: headerProps } of engine
          .getCustomHeaderSlots()
          .values()) {
          portals.push(
            createPortal(
              renderGroupHeaderFn(headerProps),
              hostEl,
              `hdr:${groupId}`
            )
          );
        }
      }

      // 4. Custom TopBar Right (`topBar.renderRight`)
      const topRightRender = engine.store.getActiveTopBarSpec()?.renderRight;
      if (isReactSlotCallback(topRightRender)) {
        const TopRightComp =
          topRightRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const topRightEl = engine.getCustomTopBarRightElement();
        if (topRightEl) {
          portals.push(
            createPortal(
              <TopRightComp
                controller={engine.controller}
                layoutState={engine.store.layoutState}
              />,
              topRightEl,
              'topbar-right'
            )
          );
        }
      }

      // 5. Custom StatusBar Right (`statusBar.renderRight`)
      const statusRightRender =
        engine.store.getActiveStatusBarSpec()?.renderRight;
      if (isReactSlotCallback(statusRightRender)) {
        const StatusRightComp =
          statusRightRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const statusRightEl = engine.getCustomStatusBarRightElement();
        if (statusRightEl) {
          portals.push(
            createPortal(
              <StatusRightComp
                controller={engine.controller}
                layoutState={engine.store.layoutState}
              />,
              statusRightEl,
              'statusbar-right'
            )
          );
        }
      }

      // 6. Custom Empty Contents (`renderEmptyContents`)
      if (isReactSlotCallback(props.renderEmptyContents)) {
        const renderEmptyFn = props.renderEmptyContents as (p: {
          controller: RedDokiaController;
        }) => React.ReactNode;
        for (const [groupId, hostEl] of engine
          .getCustomEmptyContentsSlots()
          .entries()) {
          portals.push(
            createPortal(
              renderEmptyFn({ controller: engine.controller }),
              hostEl,
              `empty:${groupId}`
            )
          );
        }
      }

      // 7. Custom Framework Icons (`customIconBridge`)
      for (const [
        id,
        { iconValue, className, hostEl },
      ] of customIconSlotsRef.current.entries()) {
        portals.push(
          createPortal(
            <ViewIcon name={iconValue as any} className={className} />,
            hostEl,
            `icon:${id}`
          )
        );
      }
    } else if (typeof document === 'undefined') {
      // SSR / renderToString fallback (Node environment where useLayoutEffect does not run)
      const ssrStore = new RedDokiaStore(buildEngineOptions(props));
      const geometry = ssrStore.solveGeometry();
      const viewsMap = ssrStore.getViewsMap();
      const allGroups = ssrStore.getAllGroups();
      for (let gIdx = 0; gIdx < allGroups.length; gIdx++) {
        const grp = allGroups[gIdx];
        const activeVid = grp.activeViewId || grp.views[0] || null;
        for (let vIdx = 0; vIdx < grp.views.length; vIdx++) {
          const viewId = grp.views[vIdx];
          const spec = viewsMap.get(viewId);
          const isActive = activeVid === viewId;
          const shouldMount = isActive || Boolean(spec?.eagerMount);

          ssrFallbackNodes.push(
            <span key={`ssr-tab:${grp.id}:${viewId}`} className="rd-tab__title">
              <ViewIcon name={spec?.icon} className="rd-tab__icon" />
              {spec?.title || viewId}
            </span>
          );

          if (!shouldMount || !spec) continue;

          const vRect = geometry.viewRects[viewId];
          const renderProps: RedDokiaViewRenderProps = {
            viewId,
            viewSpec: spec,
            params: (spec.params || {}) as Record<string, any>,
            groupId: grp.id,
            isActive,
            visible: isActive && !grp.collapsed,
            width: vRect?.width || 0,
            height: vRect?.height || 0,
            layoutState: ssrStore.layoutState,
            geometry,
            controller: ssrStore.controller,
          };

          const ViewComponent = spec.component;
          const isMountComponent = Boolean(
            typeof ViewComponent === 'function' &&
              ViewComponent.length >= 2 &&
              !(ViewComponent as { prototype?: { isReactComponent?: unknown } })
                .prototype?.isReactComponent
          );
          const ReactViewComponent = ViewComponent as
            | React.ComponentType<RedDokiaViewRenderProps>
            | undefined;

          if (!isMountComponent && ReactViewComponent) {
            ssrFallbackNodes.push(
              <ReactViewComponent
                key={`ssr-view:${viewId}`}
                {...renderProps}
              />
            );
          }
        }
      }
    }

    return (
      <div
        ref={hostRef}
        className="reddokia-react-host"
        style={{
          width: '100%',
          height: '100%',
          flex: '1 1 0%',
          minWidth: 0,
          minHeight: 0,
          display: 'flex',
          position: 'relative',
        }}
      >
        {portals}
        {ssrFallbackNodes}
      </div>
    );
  }
);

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
  RedDokiaProps,
  RedDokiaSlotRenderProps,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from '../core/types';
import { RedDokia as RedDokiaCore } from '../core/RedDokiaEngine';
import { RedDokiaStore } from '../core/RedDokiaStore';
import { ViewIcon } from './ViewIcon';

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
 * Powered by the universal `RedDokia` core engine and React `createPortal` slots.
 *
 * @ko 그리드 스테이지, 외곽 EdgeBar, 플로팅 윈도우, Zero-Unmount 뷰 포털 전체를 통합 제어하는 메인 도킹 워크벤치 컴포넌트입니다.
 *
 * @remarks
 * Mounts stateful view instances into persistent host DOM elements managed by the `RedDokia` core so splitting, docking, floating, and browser pop-outs never unmount active views.
 * @ko @remarks
 * `RedDokia` 코어가 관리하는 영구 호스트 DOM 엘리먼트에 상태형 뷰 인스턴스를 포털 마운트하여 분할·도킹·플로팅·팝아웃 전환 시에도 뷰 언마운트가 발생하지 않습니다.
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

    const extractTopBarRenderLeft = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'topBar' in layout &&
      typeof layout.topBar === 'object' &&
      layout.topBar !== null
        ? layout.topBar.renderLeft
        : undefined;

    const extractTopBarRenderRight = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'topBar' in layout &&
      typeof layout.topBar === 'object' &&
      layout.topBar !== null
        ? layout.topBar.renderRight
        : undefined;

    const extractStatusBarRenderLeft = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'statusBar' in layout &&
      typeof layout.statusBar === 'object' &&
      layout.statusBar !== null
        ? layout.statusBar.renderLeft
        : undefined;

    const extractStatusBarRenderRight = (layout: RedDokiaProps['layout']) =>
      layout &&
      typeof layout === 'object' &&
      'statusBar' in layout &&
      typeof layout.statusBar === 'object' &&
      layout.statusBar !== null
        ? layout.statusBar.renderRight
        : undefined;

    const extractEmptyContentsRenderer = (
      layout: RedDokiaProps['layout']
    ): unknown => {
      if (!layout || typeof layout !== 'object') return undefined;
      if ('renderEmptyContents' in layout && layout.renderEmptyContents) {
        return layout.renderEmptyContents;
      }
      if ('contents' in layout) {
        const contentsVal = layout.contents;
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

    const buildEngineOptions = (p: RedDokiaProps): RedDokiaProps => {
      const {
        views,
        layout,
        defaultThemeId,
        customTheme,
        locale,
        localeStrings,
        storageKey,
        className,
        style,
        injectStyles,
        styleNonce,
        renderGroupActions,
        tabContextMenuMode,
      } = p;
      return {
        views,
        layout,
        defaultThemeId,
        customTheme,
        locale,
        localeStrings,
        storageKey,
        className,
        style,
        injectStyles,
        styleNonce,
        renderGroupActions,
        tabContextMenuMode,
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
        getTabContextMenuItems: (ctx) =>
          latestPropsRef.current.getTabContextMenuItems?.(ctx) ?? [],
        onExternalNativeDrop: p.onExternalNativeDrop
          ? (evt) => latestPropsRef.current.onExternalNativeDrop?.(evt)
          : undefined,
      };
    };

    useLayoutEffect(() => {
      ensureRedDokiaStyles(undefined, {
        disabled: latestPropsRef.current.injectStyles === false,
        nonce: latestPropsRef.current.styleNonce,
      });
      const container = hostRef.current;
      if (!container) return;

      const engine = new RedDokiaCore(
        container,
        buildEngineOptions(latestPropsRef.current),
        {
          hasRenderTopBarLeft: () =>
            isReactSlotCallback(
              engineRef.current?.getActiveTopBarSpec()?.renderLeft ??
                extractTopBarRenderLeft(latestPropsRef.current.layout)
            ),
          hasRenderTopBarRight: () =>
            isReactSlotCallback(
              engineRef.current?.getActiveTopBarSpec()?.renderRight ??
                extractTopBarRenderRight(latestPropsRef.current.layout)
            ),
          hasRenderStatusBarLeft: () =>
            isReactSlotCallback(
              engineRef.current?.getActiveStatusBarSpec()?.renderLeft ??
                extractStatusBarRenderLeft(latestPropsRef.current.layout)
            ),
          hasRenderStatusBarRight: () =>
            isReactSlotCallback(
              engineRef.current?.getActiveStatusBarSpec()?.renderRight ??
                extractStatusBarRenderRight(latestPropsRef.current.layout)
            ),
          hasRenderEmptyContents: () =>
            isReactSlotCallback(
              engineRef.current?.getActiveEmptyContentsRenderer() ??
                extractEmptyContentsRenderer(latestPropsRef.current.layout)
            ),
          hasRenderGroupActions: () =>
            isReactSlotCallback(latestPropsRef.current.renderGroupActions),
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
      props.locale,
      props.localeStrings,
      props.className,
      props.style,
      props.renderGroupActions,
      props.tabContextMenuMode,
      props.onExternalNativeDrop,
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

      // 2. Custom TopBar Left & Right (`topBar.renderLeft`, `topBar.renderRight`)
      const topLeftRender = engine.getActiveTopBarSpec()?.renderLeft;
      if (isReactSlotCallback(topLeftRender)) {
        const TopLeftComp =
          topLeftRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const topLeftEl = engine.getCustomTopBarLeftElement();
        if (topLeftEl) {
          portals.push(
            createPortal(
              <TopLeftComp
                controller={engine.controller}
                layoutState={engine.getLayoutState()}
              />,
              topLeftEl,
              'topbar-left'
            )
          );
        }
      }

      const topRightRender = engine.getActiveTopBarSpec()?.renderRight;
      if (isReactSlotCallback(topRightRender)) {
        const TopRightComp =
          topRightRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const topRightEl = engine.getCustomTopBarRightElement();
        if (topRightEl) {
          portals.push(
            createPortal(
              <TopRightComp
                controller={engine.controller}
                layoutState={engine.getLayoutState()}
              />,
              topRightEl,
              'topbar-right'
            )
          );
        }
      }

      // 3. Custom StatusBar Left & Right (`statusBar.renderLeft`, `statusBar.renderRight`)
      const statusLeftRender =
        engine.getActiveStatusBarSpec()?.renderLeft;
      if (isReactSlotCallback(statusLeftRender)) {
        const StatusLeftComp =
          statusLeftRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const statusLeftEl = engine.getCustomStatusBarLeftElement();
        if (statusLeftEl) {
          portals.push(
            createPortal(
              <StatusLeftComp
                controller={engine.controller}
                layoutState={engine.getLayoutState()}
              />,
              statusLeftEl,
              'statusbar-left'
            )
          );
        }
      }

      const statusRightRender =
        engine.getActiveStatusBarSpec()?.renderRight;
      if (isReactSlotCallback(statusRightRender)) {
        const StatusRightComp =
          statusRightRender as React.ComponentType<RedDokiaSlotRenderProps>;
        const statusRightEl = engine.getCustomStatusBarRightElement();
        if (statusRightEl) {
          portals.push(
            createPortal(
              <StatusRightComp
                controller={engine.controller}
                layoutState={engine.getLayoutState()}
              />,
              statusRightEl,
              'statusbar-right'
            )
          );
        }
      }

      // 6. Custom Empty Contents (`renderEmptyContents` in `layout`)
      const emptyContentsRender =
        engine.getActiveEmptyContentsRenderer();
      if (isReactSlotCallback(emptyContentsRender)) {
        const EmptyContentsComp = emptyContentsRender as React.ComponentType<{
          controller: RedDokiaController;
        }>;
        for (const [groupId, hostEl] of engine
          .getCustomEmptyContentsSlots()
          .entries()) {
          portals.push(
            createPortal(
              <EmptyContentsComp controller={engine.controller} />,
              hostEl,
              `empty:${groupId}`
            )
          );
        }
      }

      // 6b. Custom Group Header Actions (`renderGroupActions`)
      const groupActionsRenderer = props.renderGroupActions;
      if (isReactSlotCallback(groupActionsRenderer)) {
        const GroupActionsComp = groupActionsRenderer as React.ComponentType<any>;
        for (const [groupId, { hostEl, props: actionProps }] of engine
          .getCustomGroupActionsSlots()
          .entries()) {
          portals.push(
            createPortal(
              <GroupActionsComp {...actionProps} />,
              hostEl,
              `group-actions:${groupId}`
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

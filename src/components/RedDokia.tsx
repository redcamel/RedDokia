import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  type RedDokiaAdapterBridge,
  RedDokiaEngine,
} from '../engine/RedDokiaEngine';
import { RedDokiaStore } from '../engine/RedDokiaStore';
import { createSvgIconElement } from '../icons/svgRegistry';
import type {
  RedDokiaController,
  RedDokiaProps,
  RedDokiaViewRenderProps,
  RedDokiaViewSpec,
} from '../types';
import { ViewIcon } from './ViewIcon';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? React.useLayoutEffect : useEffect;

/**
 * Isolated React Fiber host for a single view's `component` or `render` callback.
 * Prevents Hook count mismatches across views (`phase8Features.test.ts`).
 */
const ViewRenderHost: React.FC<{
  spec: RedDokiaViewSpec;
  renderProps: RedDokiaViewRenderProps;
}> = ({ spec, renderProps }) => {
  const Comp = spec.component;
  if (Comp) {
    return <Comp {...renderProps} />;
  }
  if (spec.render) {
    return <>{spec.render(renderProps)}</>;
  }
  return null;
};

interface CustomIconPortalEntry {
  id: number;
  hostEl: HTMLElement;
  iconValue: unknown;
  className: string;
}

/**
 * Main React Workbench component for RedDokia (`<RedDokia />`).
 * Powered by the zero-dependency `RedDokiaEngine` DOM core and React Portals (`createPortal`), guaranteeing Zero-Unmount view persistence across splits, tabs, drawers, floating windows, and pop-outs.
 *
 * @ko RedDokia의 메인 React 워크벤치 컴포넌트(`<RedDokia />`)입니다. 내부적으로 바닐라 `RedDokiaEngine`과 `createPortal`을 결합하여 분할·탭 이동·드로어·플로팅·팝아웃 전 구간에서 뷰 언마운트가 발생하지 않는 Zero-Unmount 아키텍처를 제공합니다.
 */
export const RedDokia = forwardRef<RedDokiaController, RedDokiaProps>(
  function RedDokia(props, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const engineRef = useRef<RedDokiaEngine | null>(null);
    const propsRef = useRef<RedDokiaProps>(props);
    propsRef.current = props;

    const [, setTick] = useState(0);
    const isMountingRef = useRef(false);
    const didMountEffectRef = useRef(false);
    const iconPortalSeqRef = useRef(0);
    const iconPortalsRef = useRef<Map<number, CustomIconPortalEntry>>(
      new Map()
    );

    useIsomorphicLayoutEffect(() => {
      const container = containerRef.current;
      if (!container) return;

      const bridge: RedDokiaAdapterBridge = {
        hasRenderTab: () => Boolean(propsRef.current.renderTab),
        hasRenderGroupHeaderActions: () =>
          Boolean(propsRef.current.renderGroupHeaderActions),
        hasRenderTopBarRight: () => Boolean(propsRef.current.renderTopBarRight),
        hasRenderStatusBarRight: () =>
          Boolean(propsRef.current.renderStatusBarRight),
        hasRenderEmptyCenter: () => Boolean(propsRef.current.renderEmptyCenter),
        customIconBridge: (hostEl, iconValue, className) => {
          const id = ++iconPortalSeqRef.current;
          iconPortalsRef.current.set(id, {
            id,
            hostEl,
            iconValue,
            className,
          });
          return () => {
            iconPortalsRef.current.delete(id);
          };
        },
        onSync: () => {
          if (!isMountingRef.current) {
            setTick((t) => t + 1);
          }
        },
      };

      isMountingRef.current = true;
      const engine = new RedDokiaEngine(container, propsRef.current, bridge);
      engineRef.current = engine;
      isMountingRef.current = false;
      setTick((t) => t + 1);

      return () => {
        didMountEffectRef.current = false;
        engine.destroy();
        engineRef.current = null;
        iconPortalsRef.current.clear();
      };
    }, []);

    useEffect(() => {
      const engine = engineRef.current;
      if (!engine) return;
      engine.store.options.onLayoutChange = props.onLayoutChange;
      engine.store.options.onReady = props.onReady;
      engine.store.options.onViewResize = props.onViewResize;
      engine.store.options.onBeforeCloseView = props.onBeforeCloseView;
      engine.store.options.getTabContextMenuItems =
        props.getTabContextMenuItems;
    });

    useEffect(() => {
      const engine = engineRef.current;
      if (!engine) return;
      if (!didMountEffectRef.current) {
        didMountEffectRef.current = true;
        return;
      }
      engine.setOptions(props);
    }, [
      props.views,
      props.defaultThemeId,
      props.customTheme,
      props.themes,
      props.locale,
      props.localeStrings,
      props.title,
      props.logoText,
      props.showTopBar,
      props.showEdgeBars,
      props.showStatusBar,
      props.className,
      props.style,
      props.presets,
      props.commands,
    ]);

    useImperativeHandle(
      ref,
      () =>
        engineRef.current?.controller ??
        new RedDokiaStore(propsRef.current).controller,
      []
    );

    // Server-Side Rendering (SSR / Node `renderToString`) fallback
    if (typeof document === 'undefined') {
      const ssrStore = new RedDokiaStore(props);
      const theme = ssrStore.getActiveTheme();
      const localeStrings = ssrStore.getLocaleStrings();
      const viewsMap = ssrStore.getViewsMap();
      const geometry = ssrStore.solveGeometry();
      const mountedIds = Array.from(ssrStore.everMountedViewIds);

      return (
        <div
          className={`reddokia-root${props.className ? ` ${props.className}` : ''}`}
          data-reddokia-theme={theme.id}
          style={props.style}
        >
          <div className="rd-main-area">
            <main
              className="rd-grid-container"
              aria-label="Workspace docking grid"
            >
              {mountedIds.map((vid) => {
                const spec = viewsMap.get(vid);
                if (!spec || (!spec.component && !spec.render)) return null;
                const vRect = geometry.viewRects[vid];
                const isVisible = Boolean(vRect?.visible);
                const renderProps: RedDokiaViewRenderProps = {
                  viewId: vid,
                  viewSpec: spec,
                  params: (spec.params || {}) as Record<string, any>,
                  groupId: vRect?.groupId || 'center',
                  isActive: isVisible,
                  visible: isVisible,
                  width: vRect?.width || 0,
                  height: vRect?.height || 0,
                  layoutState: ssrStore.layoutState,
                  geometry,
                  controller: ssrStore.controller,
                };
                return (
                  <div
                    key={vid}
                    id={`rd-tabpanel-${vid}`}
                    role="tabpanel"
                    data-view-host={vid}
                    className="rd-view-host-portal"
                  >
                    <ViewRenderHost spec={spec} renderProps={renderProps} />
                  </div>
                );
              })}
            </main>
          </div>
          {(props.showStatusBar ?? true) && (
            <footer className="rd-statusbar">
              <div className="rd-status-cluster">
                <span className="rd-status-item">
                  {localeStrings.statusBarBottom}
                </span>
                <span className="rd-status-item">
                  {localeStrings.statusBarActive}{' '}
                  {ssrStore.getActiveViewId() || 'None'}
                </span>
              </div>
              {props.renderStatusBarRight && (
                <div className="rd-status-cluster">
                  {props.renderStatusBarRight({
                    controller: ssrStore.controller,
                  })}
                </div>
              )}
            </footer>
          )}
        </div>
      );
    }

    const engine = engineRef.current;
    const portals: React.ReactPortal[] = [];

    if (engine) {
      const viewsMap = engine.store.getViewsMap();
      const localeStrings = engine.store.getLocaleStrings();

      // 1. View content portals (one persistent hostEl per ever-mounted viewId)
      const mountedEntries = engine.getMountedViewEntries();
      for (let i = 0; i < mountedEntries.length; i++) {
        const { viewId, hostEl, renderProps } = mountedEntries[i];
        const spec = viewsMap.get(viewId);
        if (spec && (spec.component || spec.render)) {
          portals.push(
            createPortal(
              <ViewRenderHost spec={spec} renderProps={renderProps} />,
              hostEl,
              `view:${viewId}`
            )
          );
        }
      }

      // 2. Custom `renderTab` portals
      if (props.renderTab) {
        for (const slot of engine.getCustomTabSlots().values()) {
          const v = slot.props.viewSpec;
          const isClosable = v.closable !== false && !v.pinned;
          const defaultTabNode = (
            <>
              <ViewIcon name={v.icon} className="rd-tab-svg-icon" />
              <span className="rd-tab-title">{v.title}</span>
              {v.dirty && (
                <span
                  className="rd-tab-dirty-dot"
                  title={localeStrings.dirtyTooltip}
                />
              )}
              {v.badge !== undefined && (
                <span className="rd-tab-badge">{v.badge}</span>
              )}
              {isClosable && (
                <button
                  type="button"
                  className="rd-tab-close"
                  title={localeStrings.closeTabTooltip}
                  onClick={(e) => {
                    e.stopPropagation();
                    slot.props.close();
                  }}
                >
                  <ViewIcon name="X" className="rd-tab-close-svg" />
                </button>
              )}
            </>
          );
          portals.push(
            createPortal(
              props.renderTab({
                ...slot.props,
                defaultTab: defaultTabNode,
              }),
              slot.hostEl,
              `tab:${slot.key}`
            )
          );
        }
      }

      // 3. Custom `renderGroupHeaderActions` portals
      if (props.renderGroupHeaderActions) {
        for (const slot of engine.getCustomHeaderSlots().values()) {
          portals.push(
            createPortal(
              props.renderGroupHeaderActions(slot.props),
              slot.hostEl,
              `hdr:${slot.groupId}`
            )
          );
        }
      }

      // 4. Custom `renderEmptyCenter` portals
      if (props.renderEmptyCenter) {
        for (const [groupId, hostEl] of engine
          .getCustomEmptyCenterSlots()
          .entries()) {
          portals.push(
            createPortal(
              props.renderEmptyCenter({ controller: engine.controller }),
              hostEl,
              `empty:${groupId}`
            )
          );
        }
      }

      // 5. Custom `renderTopBarRight` portal
      const topRightEl = engine.getCustomTopBarRightElement();
      if (props.renderTopBarRight && topRightEl) {
        portals.push(
          createPortal(
            props.renderTopBarRight({ controller: engine.controller }),
            topRightEl,
            'topbar-right'
          )
        );
      }

      // 6. Custom `renderStatusBarRight` portal
      const statusRightEl = engine.getCustomStatusBarRightElement();
      if (props.renderStatusBarRight && statusRightEl) {
        portals.push(
          createPortal(
            props.renderStatusBarRight({ controller: engine.controller }),
            statusRightEl,
            'statusbar-right'
          )
        );
      }

      // 7. Custom React icon portals (when icon is a React component or JSX element rather than a built-in string)
      for (const iconEntry of iconPortalsRef.current.values()) {
        portals.push(
          createPortal(
            <ViewIcon
              name={iconEntry.iconValue as string}
              className={iconEntry.className}
            />,
            iconEntry.hostEl,
            `icon:${iconEntry.id}`
          )
        );
      }
    }

    void createSvgIconElement;

    return (
      <div
        ref={containerRef}
        style={{
          width: '100%',
          height: '100%',
          display: 'contents',
        }}
      >
        {portals}
      </div>
    );
  }
);

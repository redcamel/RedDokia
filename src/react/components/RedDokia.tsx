import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { createPortal } from 'react-dom';
import { Check } from 'lucide-react';
import type {
  DockZone,
  EdgeSlot,
  LayoutNode,
  LayoutOrientation,
  Rect,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaLocale,
  RedDokiaOpenViewOptions,
  RedDokiaResizeEvent,
  RedDokiaTheme,
  RedDokiaVanillaViewLifecycle,
  RedDokiaViewMetadataPatch,
  RedDokiaViewMountHandler,
  RedDokiaViewSpec,
  RedDokiaProps,
  SolvedGeometry,
  SplitNode
} from '../../core/types';
import { DEFAULT_THEME_ID, REDDOKIA_THEMES } from '../../core/themes';
import { resolveRedDokiaLocale } from '../../core/locales';
import { ensureRedDokiaStyles } from '../../core/styles/ensureRedDokiaStyles';
import {
  activateOrToggleEdgeViewInTree,
  cloneLayoutTree,
  closeAllViewsInGroupInTree,
  closeOtherViewsInGroupInTree,
  closeSavedViewsInGroupInTree,
  closeViewByIdInTree,
  closeViewsToRightInGroupInTree,
  compileLayoutSchema,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  equalizeSplitChildrenInTree,
  findAdjacentGroupId,
  openViewInDocumentGroupInTree,
  resolveNextActiveViewByMru,
  scanEdgeGroups,
  swapGroupsInTree,
  toggleEdgeSlotInTree,
  toggleNodeCollapseInTree
} from '../../core/treeOps';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
  pruneClosedDynamicViews
} from '../../core/snapshotSerializer';
import { solveLayoutGeometry } from '../../core/geometrySolver';
import { syncTabListScrollIndicators } from '../../core/tabScrollErgonomics';
import {
  isStructuralLayoutChange,
  LayoutHistoryManager
} from '../../core/layoutHistory';
import {
  type AutoCollapseTarget,
  evaluateResponsiveCollapse
} from '../../core/responsiveCollapse';
import { useWorkbenchShortcuts } from '../hooks/useWorkbenchShortcuts';
import { useWorkbenchCommands } from '../hooks/useWorkbenchCommands';
import { useSashResizeHandlers } from '../hooks/useSashResizeHandlers';
import { useFloatingWindowHandlers } from '../hooks/useFloatingWindowHandlers';
import {
  reconcilePopoutWindowsWithLayout,
  useFloatingAndPopoutActions
} from '../hooks/useFloatingAndPopoutActions';
import { useDockDragSession } from '../hooks/useDockDragSession';
import { useDrawerResizeHandlers } from '../hooks/useDrawerResizeHandlers';
import { isValidViewIconValue, ViewIcon } from './ViewIcon';
import { WorkbenchTopBar } from './WorkbenchTopBar';
import { WorkbenchEdgeBar } from './WorkbenchEdgeBar';
import { WorkbenchStatusBar } from './WorkbenchStatusBar';
import { TabContextMenu, type TabContextMenuState } from './TabContextMenu';
import { CommandPaletteModal } from './CommandPaletteModal';
import { GridGroupView } from './GridGroupView';
import { SashLayer } from './SashLayer';
import { DockCompassOverlay } from './DockCompassOverlay';
import { FloatingWindowLayer } from './FloatingWindowLayer';
import { PopoutWindowPortal } from './PopoutWindowPortal';

// Isolates hook state inside render-callback views across layout updates
const ViewRenderHost: React.FC<{
  renderFn: (props: any) => React.ReactNode;
  renderProps: any;
}> = ({ renderFn, renderProps }) => <>{renderFn(renderProps)}</>;

// Hosts framework-agnostic Vanilla DOM mount(container, props) views inside React portals
const ViewMountHost: React.FC<{
  mountFn: RedDokiaViewMountHandler<any>;
  renderProps: any;
}> = ({ mountFn, renderProps }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const lifecycleRef = useRef<RedDokiaVanillaViewLifecycle<any> | null>(null);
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

// Resolves the initial focused group, preferring the center root document group
function resolveInitialActiveGroupId(
  rootGrid: SplitNode,
  explicitId?: string
): string {
  if (explicitId) return explicitId;
  let firstGroupId: string | null = null;
  let firstDocGroupId: string | null = null;
  let centerGroupId: string | null = null;

  function scan(node: LayoutNode) {
    if (centerGroupId) return;
    if (node.type === 'group') {
      if (!firstGroupId) firstGroupId = node.id;
      if (!firstDocGroupId && !node.edgeSlot) firstDocGroupId = node.id;
      if (node.isCenterRootGroup) {
        centerGroupId = node.id;
      }
      return;
    }
    for (let i = 0; i < node.children.length; i++) {
      scan(node.children[i]);
    }
  }
  scan(rootGrid);
  return centerGroupId || firstDocGroupId || firstGroupId || 'group-1';
}

/**
 * Primary docking workbench component orchestrating the grid stage, edge bars, floating windows, and Zero-Unmount view portals.
 * @ko 그리드 스테이지, 외곽 EdgeBar, 플로팅 윈도우, Zero-Unmount 뷰 포털 전체를 통합 제어하는 메인 도킹 워크벤치 컴포넌트입니다.
 *
 * @remarks
 * Mounts stateful view instances into persistent host DOM elements so splitting, docking, floating, and browser pop-outs never unmount active views.
 * @ko @remarks
 * 상태형 뷰 인스턴스를 영구 호스트 DOM 엘리먼트에 포털 마운트하여 분할·도킹·플로팅·팝아웃 전환 시에도 뷰 언마운트가 발생하지 않습니다.
 */
export const RedDokia = forwardRef<
  RedDokiaController,
  RedDokiaProps
>(function RedDokia(
  {
    views: viewsInput,
    defaultLayout,
    className,
    style,
    onReady,
    renderView,
    renderTab,
    onRenameView,
    renderEmptyCenter,
    renderGroupHeaderActions,
    renderTopBarRight,
    renderStatusBarRight,
    getTabContextMenuItems,
    onBeforeCloseView,
    themes: themesInput = REDDOKIA_THEMES,
    customTheme,
    defaultThemeId = DEFAULT_THEME_ID,
    defaultActiveGroupId,
    title = 'RedDokia',
    logoText = 'RD',
    showTopBar = true,
    showEdgeBars = true,
    showLeftEdgeBar,
    showRightEdgeBar,
    showStatusBar = true,
    enableShortcuts = true,
    storageKey,
    storageVersion = '1',
    commands: externalCommands,
    presets,
    onLayoutChange,
    onViewResize,
    responsiveCollapse,
    edgeDrawerSlots: edgeDrawerSlotsInput,
    showGroupHeaderActions = false,
    locale: localeProp = 'ko',
    localeStrings: localeStringsProp,
    onDuplicateView
  },
  ref
) {

  // Inject core RedDokia stylesheets once on client entry
  useEffect(() => {
    ensureRedDokiaStyles();
  }, []);
  if (typeof document !== 'undefined') {
    ensureRedDokiaStyles();
  }

  const [activeLocale, setActiveLocale] = useState<RedDokiaLocale>(localeProp);
  useEffect(() => {
    setActiveLocale(localeProp);
  }, [localeProp]);
  const localeStrings = useMemo(
    () => resolveRedDokiaLocale(activeLocale, localeStringsProp),
    [activeLocale, localeStringsProp]
  );

  // Track most-recently-used view order for smart tab close fallback
  const mruViewsRef = useRef<string[]>([]);
  const recordMruView = useCallback((viewId: string | null | undefined) => {
    if (!viewId) return;
    const arr = mruViewsRef.current;
    const idx = arr.indexOf(viewId);
    if (idx === 0) return;
    if (idx !== -1) arr.splice(idx, 1);
    arr.unshift(viewId);
    if (arr.length > 64) arr.length = 64;
  }, []);
  const initialEdgeDrawerSlots = useMemo<
    Partial<Record<EdgeSlot, boolean>> | undefined
  >(() => {
    if (!edgeDrawerSlotsInput) return undefined;
    if (Array.isArray(edgeDrawerSlotsInput)) {
      if (edgeDrawerSlotsInput.length === 0) return undefined;
      const map: Partial<Record<EdgeSlot, boolean>> = {};
      for (let i = 0; i < edgeDrawerSlotsInput.length; i++) {
        map[edgeDrawerSlotsInput[i]] = true;
      }
      return map;
    }
    return { ...edgeDrawerSlotsInput };
  }, [edgeDrawerSlotsInput]);
  const effectiveShowLeftEdgeBar =
    showLeftEdgeBar !== undefined ? showLeftEdgeBar : showEdgeBars;
  const effectiveShowRightEdgeBar =
    showRightEdgeBar !== undefined ? showRightEdgeBar : showEdgeBars;
  const fallbackTreeFactory = useCallback(
    () => compileLayoutSchema(defaultLayout),
    [defaultLayout]
  );

  const baseViews = useMemo<Record<string, RedDokiaViewSpec>>(() => {
    if (Array.isArray(viewsInput)) {
      const map: Record<string, RedDokiaViewSpec> = {};
      for (let i = 0; i < viewsInput.length; i++) {
        const spec = viewsInput[i];
        if (spec && spec.id) {
          map[spec.id] = spec;
        }
      }
      return map;
    }
    return viewsInput;
  }, [viewsInput]);

  const themes = useMemo<Record<string, RedDokiaTheme>>(() => {
    if (Array.isArray(themesInput)) {
      const map: Record<string, RedDokiaTheme> = { ...REDDOKIA_THEMES };
      for (let i = 0; i < themesInput.length; i++) {
        const t = themesInput[i];
        if (t && t.id) map[t.id] = t;
      }
      return map;
    }
    return { ...REDDOKIA_THEMES, ...themesInput };
  }, [themesInput]);

  // Non-serializable runtime view registries and Direct-DOM element refs
  const dynamicComponentMapRef = useRef<
    Record<
      string,
      React.ComponentType<any> | RedDokiaViewMountHandler<any> | undefined
    >
  >({});
  const dynamicRenderMapRef = useRef<
    Record<string, ((props: any) => React.ReactNode) | undefined>
  >({});
  const dynamicMountMapRef = useRef<
    Record<string, RedDokiaViewMountHandler<any> | undefined>
  >({});
  const dynamicIconMapRef = useRef<
    Record<
      string,
      | string
      | React.ReactNode
      | React.ComponentType<{ className?: string }>
      | undefined
    >
  >({});
  const workbenchContainerRef = useRef<HTMLElement | null>(null);
  const groupDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const floatingGroupDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const tabListDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const viewDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const viewHostElementsRef = useRef<Record<string, HTMLDivElement | null>>({});
  const [popoutDimsMap, setPopoutDimsMap] = useState<
    Record<string, { width: number; height: number }>
  >({});

  // Lazily creates persistent DOM host containers for Zero-Unmount view portals
  const getOrCreateViewHostElement = useCallback(
    (vId: string): HTMLDivElement | null => {
      if (typeof document === 'undefined') return null;
      let hostEl = viewHostElementsRef.current[vId];
      if (!hostEl) {
        hostEl = document.createElement('div');
        hostEl.style.width = '100%';
        hostEl.style.height = '100%';
        viewHostElementsRef.current[vId] = hostEl;
      }
      return hostEl;
    },
    []
  );
  const sashDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const cornerSashDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropPreviewDomRef = useRef<HTMLDivElement | null>(null);
  const dropPreviewLabelDomRef = useRef<HTMLSpanElement | null>(null);
  const tabInsertPinDomRef = useRef<HTMLDivElement | null>(null);
  const compassClusterDomRef = useRef<HTMLDivElement | null>(null);
  const compassRootDomRef = useRef<HTMLDivElement | null>(null);
  const dragGhostDomRef = useRef<HTMLDivElement | null>(null);
  const edgeBucketDomRefs = useRef<Record<EdgeSlot, HTMLElement | null>>({
    'left-top': null,
    'left-bottom': null,
    'right-top': null,
    'right-bottom': null,
    bottom: null
  });
  const prevViewDimsRef = useRef<Record<string, number>>(Object.create(null));

  const cleanupViewRefs = useCallback((vId: string) => {
    delete dynamicComponentMapRef.current[vId];
    delete dynamicRenderMapRef.current[vId];
    delete dynamicMountMapRef.current[vId];
    delete dynamicIconMapRef.current[vId];
    delete viewDomRefs.current[vId];
    delete viewHostElementsRef.current[vId];
    delete prevViewDimsRef.current[vId];
  }, []);

  const hasDirectDynamicComponent = useCallback(
    (vId: string) =>
      Boolean(
        dynamicComponentMapRef.current[vId] ||
          dynamicRenderMapRef.current[vId] ||
          dynamicMountMapRef.current[vId]
      ),
    []
  );

  const popoutViewIdsRef = useRef<string[]>([]);

  const pruneDynamic = useCallback(
    (
      nextRoot: SplitNode,
      currentRuntimeViews?: Record<string, RedDokiaViewMetadataPatch>,
      nextFloatingGroups?: RedDokiaFloatingGroup[]
    ) =>
      pruneClosedDynamicViews(
        nextRoot,
        currentRuntimeViews,
        nextFloatingGroups,
        baseViews,
        cleanupViewRefs,
        popoutViewIdsRef.current.length > 0
          ? popoutViewIdsRef.current
          : undefined
      ),
    [baseViews, cleanupViewRefs]
  );

  // Initialize layout state from versioned localStorage snapshot or default schema
  const [layoutState, setRawLayoutState] = useState<RedDokiaLayoutState>(() => {
    const targetVersion = String(storageVersion);
    const initialTree = fallbackTreeFactory();
    const initialActiveGroupId = resolveInitialActiveGroupId(
      initialTree,
      defaultActiveGroupId
    );
    if (storageKey && typeof window !== 'undefined') {
      try {
        const raw = window.localStorage.getItem(storageKey);
        if (raw) {
          const restored = parseAndReconcileSnapshot(raw, {
            storageVersion: targetVersion,
            requireVersionMatch: true,
            baseViews,
            fallbackTreeFactory,
            defaultThemeId,
            showStatusBar,
            defaultActiveGroupId: initialActiveGroupId,
            hasDirectDynamicComponent,
            onCleanupViewId: cleanupViewRefs
          });
          if (restored) {
            if (!themes[restored.themeId]) {
              restored.themeId = themes[defaultThemeId]
                ? defaultThemeId
                : DEFAULT_THEME_ID;
            }
            return restored;
          }
        }
      } catch {
        // Ignore invalid stored state
      }
    }
    return {
      version: targetVersion,
      themeId: defaultThemeId,
      edgeBars: { left: true, right: true, bottom: true },
      edgeDrawerSlots: initialEdgeDrawerSlots,
      statusBarVisible: showStatusBar,
      activeGroupId: initialActiveGroupId,
      maximizedGroupId: null,
      rootGrid: initialTree,
      floatingGroups: undefined,
      runtimeViews: undefined
    };
  });

  useEffect(() => {
    setRawLayoutState(prev =>
      prev.themeId === defaultThemeId
        ? prev
        : { ...prev, themeId: defaultThemeId }
    );
  }, [defaultThemeId]);

  // Structural layout undo/redo history stack
  const historyRef = useRef<LayoutHistoryManager>(new LayoutHistoryManager(30));
  const [, setHistoryTick] = useState(0);

  const autoCollapsedRef = useRef<Set<AutoCollapseTarget>>(new Set());

  const setLayoutState = useCallback<
    React.Dispatch<React.SetStateAction<RedDokiaLayoutState>>
  >(action => {
    setRawLayoutState(prev => {
      const next = typeof action === 'function' ? action(prev) : action;
      if (next !== prev && isStructuralLayoutChange(prev, next)) {
        historyRef.current.push(prev);
        setHistoryTick(t => t + 1);
      }
      return next;
    });
  }, []);

  const undoLayout = useCallback((): boolean => {
    const restored = historyRef.current.undo(liveStateRef.current);
    if (!restored) return false;
    setRawLayoutState(restored);
    setHistoryTick(t => t + 1);
    return true;
  }, []);

  const redoLayout = useCallback((): boolean => {
    const restored = historyRef.current.redo(liveStateRef.current);
    if (!restored) return false;
    setRawLayoutState(restored);
    setHistoryTick(t => t + 1);
    return true;
  }, []);

  const canUndoLayout = historyRef.current.canUndo();
  const canRedoLayout = historyRef.current.canRedo();

  // Merge static base view specs with runtime metadata patches and dynamic registrations
  const views = useMemo<Record<string, RedDokiaViewSpec>>(() => {
    const runtimeViews = layoutState.runtimeViews;
    if (!runtimeViews) return baseViews;

    const merged: Record<string, RedDokiaViewSpec> = { ...baseViews };
    for (const viewId in runtimeViews) {
      const patch = runtimeViews[viewId];
      if (!patch) continue;
      const base = merged[viewId];
      const template =
        patch.templateId && baseViews[patch.templateId]
          ? baseViews[patch.templateId]
          : undefined;
      const directComp = dynamicComponentMapRef.current[viewId];
      const directRender = dynamicRenderMapRef.current[viewId];
      const directMount = dynamicMountMapRef.current[viewId];
      const directIcon = dynamicIconMapRef.current[viewId];
      const validPatchIcon = isValidViewIconValue(patch.icon)
        ? patch.icon
        : undefined;

      if (base) {
        merged[viewId] = {
          ...base,
          ...patch,
          icon:
            validPatchIcon !== undefined
              ? validPatchIcon
              : directIcon !== undefined
              ? directIcon
              : base.icon !== undefined
              ? base.icon
              : template?.icon,
          params:
            patch.params !== undefined
              ? { ...(base.params || {}), ...patch.params }
              : base.params,
          component: directComp || base.component || template?.component,
          render: directRender || base.render || template?.render,
          mount: directMount || base.mount || template?.mount
        };
      } else {
        merged[viewId] = {
          id: viewId,
          templateId: patch.templateId,
          title: patch.title || template?.title || viewId,
          icon:
            validPatchIcon !== undefined
              ? validPatchIcon
              : directIcon !== undefined
              ? directIcon
              : template?.icon,
          defaultRole: patch.defaultRole || template?.defaultRole || 'document',
          badge: patch.badge !== undefined ? patch.badge : template?.badge,
          closable: patch.closable !== undefined ? patch.closable : true,
          dirty: patch.dirty,
          pinned: patch.pinned,
          renamable:
            patch.renamable !== undefined
              ? patch.renamable
              : template?.renamable,
          preview: patch.preview,
          minWidth:
            patch.minWidth !== undefined ? patch.minWidth : template?.minWidth,
          maxWidth:
            patch.maxWidth !== undefined ? patch.maxWidth : template?.maxWidth,
          minHeight:
            patch.minHeight !== undefined
              ? patch.minHeight
              : template?.minHeight,
          maxHeight:
            patch.maxHeight !== undefined
              ? patch.maxHeight
              : template?.maxHeight,
          params:
            patch.params !== undefined
              ? { ...(template?.params || {}), ...patch.params }
              : template?.params,
          component: directComp || template?.component,
          render: directRender || template?.render,
          mount: directMount || template?.mount
        };
      }
    }
    return merged;
  }, [baseViews, layoutState.runtimeViews]);

  const baseActiveTheme =
    themes[layoutState.themeId] ||
    themes[defaultThemeId] ||
    REDDOKIA_THEMES[DEFAULT_THEME_ID];

  const activeTheme = useMemo(() => {
    if (!customTheme) return baseActiveTheme;
    return {
      ...baseActiveTheme,
      ...customTheme,
      accent: customTheme.accent || baseActiveTheme.accent,
      islandGap:
        customTheme.islandGap !== undefined
          ? customTheme.islandGap
          : baseActiveTheme.islandGap
    };
  }, [baseActiveTheme, customTheme]);

  const [containerSize, setContainerSize] = useState({
    width: 1080,
    height: 620
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openOverflowGroupId, setOpenOverflowGroupId] = useState<string | null>(
    null
  );
  const [renamingViewId, setRenamingViewId] = useState<string | null>(null);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [commandQuery, setCommandQuery] = useState('');
  const [selectedCommandIdx, setSelectedCommandIdx] = useState(0);
  const [draggingTabInfo, setDraggingTabInfo] = useState<{
    viewId: string;
    sourceGroupId: string;
    isGroupDrag?: boolean;
  } | null>(null);
  const [tabContextMenu, setTabContextMenu] =
    useState<TabContextMenuState | null>(null);

  const liveTreeRef = useRef<SplitNode>(layoutState.rootGrid);
  liveTreeRef.current = layoutState.rootGrid;
  const liveStateRef = useRef<RedDokiaLayoutState>(layoutState);
  liveStateRef.current = layoutState;
  const onViewResizeRef = useRef(onViewResize);
  onViewResizeRef.current = onViewResize;

  // Reusable resize event payload to avoid per-frame object allocations
  const sharedResizeEventRef = useRef<RedDokiaResizeEvent>({
    viewId: '',
    groupId: '',
    top: 0,
    left: 0,
    width: 0,
    height: 0
  });

  const emitChangedViewResizes = useCallback(
    (viewRects: SolvedGeometry['viewRects']) => {
      const cb = onViewResizeRef.current;
      if (!cb) return;
      const evt = sharedResizeEventRef.current;
      const prevDims = prevViewDimsRef.current;

      for (const vId in viewRects) {
        const r = viewRects[vId];
        if (!r || !r.visible) continue;
        const packed = ((r.width & 0xffff) << 16) | (r.height & 0xffff);
        if (prevDims[vId] !== packed) {
          prevDims[vId] = packed;
          evt.viewId = vId;
          evt.groupId = r.groupId;
          evt.top = r.top;
          evt.left = r.left;
          evt.width = r.width;
          evt.height = r.height;
          cb(evt);
        }
      }
    },
    []
  );

  const emitSingleViewResize = useCallback(
    (
      viewId: string,
      groupId: string,
      top: number,
      left: number,
      width: number,
      height: number
    ) => {
      const cb = onViewResizeRef.current;
      if (!cb) return;
      const prevDims = prevViewDimsRef.current;
      const packed = ((width & 0xffff) << 16) | (height & 0xffff);
      if (prevDims[viewId] !== packed) {
        prevDims[viewId] = packed;
        const evt = sharedResizeEventRef.current;
        evt.viewId = viewId;
        evt.groupId = groupId;
        evt.top = top;
        evt.left = left;
        evt.width = width;
        evt.height = height;
        cb(evt);
      }
    },
    []
  );

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(prev => (prev === msg ? null : prev)), 2400);
  }, []);

  // Observe workbench stage dimensions and evaluate responsive edge auto-collapse
  useEffect(() => {
    const el = workbenchContainerRef.current;
    if (!el) return;
    const update = () => {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const nextW = Math.floor(r.width);
        const nextH = Math.floor(r.height);
        setContainerSize(prev =>
          prev.width === nextW && prev.height === nextH
            ? prev
            : { width: nextW, height: nextH }
        );
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [
    showTopBar,
    showEdgeBars,
    showStatusBar,
    layoutState.edgeBars,
    layoutState.statusBarVisible
  ]);

  useEffect(() => {
    if (!responsiveCollapse) return;
    setRawLayoutState(prev => {
      const evaluated = evaluateResponsiveCollapse(
        prev.rootGrid,
        containerSize.width,
        containerSize.height,
        responsiveCollapse,
        autoCollapsedRef.current
      );
      autoCollapsedRef.current = evaluated.nextAutoCollapsed;
      if (!evaluated.changed) return prev;
      return {
        ...prev,
        rootGrid: evaluated.nextRoot
      };
    });
  }, [containerSize.width, containerSize.height, responsiveCollapse]);

  // Solve pixel coordinates for grid groups, sashes, drawers, and floating windows
  const geometry = useMemo(
    () =>
      solveLayoutGeometry(
        layoutState.rootGrid,
        {
          top: 0,
          left: 0,
          width: containerSize.width,
          height: containerSize.height
        },
        undefined,
        layoutState.maximizedGroupId,
        activeTheme.islandGap,
        layoutState.floatingGroups,
        layoutState.edgeDrawerSlots,
        views
      ),
    [
      layoutState.rootGrid,
      containerSize,
      layoutState.maximizedGroupId,
      activeTheme.islandGap,
      layoutState.floatingGroups,
      layoutState.edgeDrawerSlots,
      views
    ]
  );

  useEffect(() => {
    for (const gId in geometry.groupRects) {
      const activeId = geometry.groupRects[gId].node.activeViewId;
      if (activeId && gId === layoutState.activeGroupId) {
        recordMruView(activeId);
      }
    }
    if (layoutState.floatingGroups) {
      for (let i = 0; i < layoutState.floatingGroups.length; i++) {
        const fg = layoutState.floatingGroups[i];
        if (fg.activeViewId && fg.id === layoutState.activeGroupId) {
          recordMruView(fg.activeViewId);
        }
      }
    }
  }, [
    geometry.groupRects,
    layoutState.activeGroupId,
    layoutState.floatingGroups,
    recordMruView
  ]);

  useEffect(() => {
    emitChangedViewResizes(geometry.viewRects);
  }, [geometry, emitChangedViewResizes]);

  useEffect(() => {
    for (const gId in geometry.groupRects) {
      const activeId = geometry.groupRects[gId].node.activeViewId;
      if (!activeId) continue;
      const listEl = tabListDomRefs.current[gId];
      if (!listEl) continue;
      const activeTabEl = listEl.querySelector(
        `[data-reddokia-tab-id="${activeId}"]`
      ) as HTMLElement | null;
      if (activeTabEl) {
        activeTabEl.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest'
        });
      }
      syncTabListScrollIndicators(listEl);
    }
  }, [layoutState.rootGrid, layoutState.activeGroupId, geometry.groupRects]);

  const toggleGroupCollapse = useCallback((targetId: string) => {
    setLayoutState(prev => {
      const scanned = scanEdgeGroups(prev.rootGrid);
      if (
        targetId === scanned.rightCol?.id ||
        targetId === scanned.rightTop?.id ||
        targetId === scanned.rightBottom?.id
      ) {
        autoCollapsedRef.current.delete('right');
      } else if (
        targetId === scanned.leftCol?.id ||
        targetId === scanned.leftTop?.id ||
        targetId === scanned.leftBottom?.id
      ) {
        autoCollapsedRef.current.delete('left');
      } else if (targetId === scanned.bottom?.id) {
        autoCollapsedRef.current.delete('bottom');
      }
      return {
        ...prev,
        maximizedGroupId:
          prev.maximizedGroupId === targetId ? null : prev.maximizedGroupId,
        rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
      };
    });
  }, [setLayoutState]);

  const handleActivateOrToggleEdgeView = useCallback(
    (groupId: string, viewId: string) => {
      recordMruView(viewId);
      setLayoutState(prev => {
        const scanned = scanEdgeGroups(prev.rootGrid);
        if (
          groupId === scanned.rightCol?.id ||
          groupId === scanned.rightTop?.id ||
          groupId === scanned.rightBottom?.id
        ) {
          autoCollapsedRef.current.delete('right');
        } else if (
          groupId === scanned.leftCol?.id ||
          groupId === scanned.leftTop?.id ||
          groupId === scanned.leftBottom?.id
        ) {
          autoCollapsedRef.current.delete('left');
        } else if (groupId === scanned.bottom?.id) {
          autoCollapsedRef.current.delete('bottom');
        }
        return {
          ...prev,
          activeGroupId: groupId,
          maximizedGroupId:
            prev.maximizedGroupId === groupId ? null : prev.maximizedGroupId,
          rootGrid: activateOrToggleEdgeViewInTree(
            prev.rootGrid,
            groupId,
            viewId
          )
        };
      });
    },
    [recordMruView, setLayoutState]
  );

  const toggleEdgeSlot = useCallback((slot: EdgeSlot) => {
    if (slot === 'right-top' || slot === 'right-bottom') {
      autoCollapsedRef.current.delete('right');
    } else if (slot === 'left-top' || slot === 'left-bottom') {
      autoCollapsedRef.current.delete('left');
    } else if (slot === 'bottom') {
      autoCollapsedRef.current.delete('bottom');
    }
    setLayoutState(prev => ({
      ...prev,
      maximizedGroupId: null,
      rootGrid: toggleEdgeSlotInTree(prev.rootGrid, slot)
    }));
  }, [setLayoutState]);

  const toggleEdgeSlotDrawer = useCallback((slot: EdgeSlot) => {
    setLayoutState(prev => {
      const currentlyDrawer = Boolean(prev.edgeDrawerSlots?.[slot]);
      const nextDrawer = !currentlyDrawer;
      const nextSlots: Partial<Record<EdgeSlot, boolean>> = {
        ...(prev.edgeDrawerSlots || {}),
        [slot]: nextDrawer
      };

      const clone = cloneLayoutTree(prev.rootGrid);
      function ensureVisible(node: LayoutNode, parent: SplitNode | null = null) {
        if (node.type === 'group' && node.edgeSlot === slot) {
          if (node.views.length > 0) {
            node.collapsed = false;
            if (parent) parent.collapsed = false;
          }
        } else if (node.type === 'split') {
          for (let i = 0; i < node.children.length; i++) {
            ensureVisible(node.children[i], node);
          }
        }
      }
      ensureVisible(clone, null);

      return {
        ...prev,
        maximizedGroupId: null,
        edgeDrawerSlots: nextSlots,
        rootGrid: clone
      };
    });
  }, [setLayoutState]);

  const isEdgeSlotDrawer = useCallback((slot: EdgeSlot): boolean => {
    return Boolean(liveStateRef.current.edgeDrawerSlots?.[slot]);
  }, []);

  const toggleMaximizeGroup = useCallback((groupId?: string) => {
    setLayoutState(prev => {
      const targetId = groupId || prev.activeGroupId;
      if (!targetId) return prev;

      if (
        prev.floatingGroups &&
        prev.floatingGroups.some(fg => fg.id === targetId)
      ) {
        return {
          ...prev,
          activeGroupId: targetId,
          floatingGroups: prev.floatingGroups.map(fg => {
            if (fg.id !== targetId) return fg;
            if (fg.maximized) {
              const r = fg.restoreRect;
              return {
                ...fg,
                maximized: false,
                top: r ? r.top : fg.top,
                left: r ? r.left : fg.left,
                width: r ? r.width : fg.width,
                height: r ? r.height : fg.height
              };
            }
            return {
              ...fg,
              maximized: true,
              collapsed: false,
              restoreRect: {
                top: fg.top,
                left: fg.left,
                width: fg.width,
                height: fg.height
              }
            };
          })
        };
      }
      return {
        ...prev,
        activeGroupId: targetId,
        maximizedGroupId: prev.maximizedGroupId === targetId ? null : targetId
      };
    });
  }, [setLayoutState]);

  const {
    popoutWindows,
    setPopoutWindows,
    removeViewFromPopoutList,
    removeViewFromFloatingList,
    floatView,
    floatGroup,
    redockFloatingGroup,
    toggleFloatingCollapse,
    toggleFloatingMaximize,
    popoutView,
    popoutGroup,
    handleActivatePopoutTab,
    handleActivateFloatingTab
  } = useFloatingAndPopoutActions({
    containerSize,
    views,
    mruViewsRef,
    recordMruView,
    fallbackTreeFactory,
    setLayoutState,
    showToast,
    localeStrings
  });

  const allPopoutViewIds = useMemo<string[]>(() => {
    if (popoutWindows.length === 0) return [];
    const list: string[] = [];
    for (let i = 0; i < popoutWindows.length; i++) {
      const pw = popoutWindows[i];
      if (pw.views && pw.views.length > 0) {
        for (let j = 0; j < pw.views.length; j++) {
          if (!list.includes(pw.views[j])) {
            list.push(pw.views[j]);
          }
        }
      } else if (!list.includes(pw.viewId)) {
        list.push(pw.viewId);
      }
    }
    return list;
  }, [popoutWindows]);
  popoutViewIdsRef.current = allPopoutViewIds;

  // Reconcile pop-out windows if Undo/Redo/Import restored views into the main layout
  useLayoutEffect(() => {
    if (popoutWindows.length === 0) return;
    setPopoutWindows(prev =>
      reconcilePopoutWindowsWithLayout(
        prev,
        layoutState.rootGrid,
        layoutState.floatingGroups,
        mruViewsRef.current
      )
    );
  }, [
    layoutState.rootGrid,
    layoutState.floatingGroups,
    popoutWindows.length,
    setPopoutWindows
  ]);

  // Persist layout snapshot to localStorage and notify external listeners
  useEffect(() => {
    if (storageKey && typeof window !== 'undefined') {
      try {
        const popoutIds =
          allPopoutViewIds.length > 0 ? allPopoutViewIds : undefined;
        const json = createSerializedSnapshotJson(
          layoutState,
          String(storageVersion),
          popoutIds,
          fallbackTreeFactory
        );
        window.localStorage.setItem(storageKey, json);
      } catch {
        // Ignore storage quota errors
      }
    }
    if (onLayoutChange) {
      onLayoutChange(layoutState);
    }
  }, [
    layoutState,
    allPopoutViewIds,
    storageKey,
    storageVersion,
    fallbackTreeFactory,
    onLayoutChange
  ]);

  // Core view lifecycle, docking, and group management actions
  const openViewInDocumentGroup = useCallback(
    (
      viewId: string,
      targetGroupOrOptions?: string | RedDokiaOpenViewOptions
    ) => {
      const options: RedDokiaOpenViewOptions | undefined =
        typeof targetGroupOrOptions === 'string'
          ? { targetGroupId: targetGroupOrOptions }
          : targetGroupOrOptions;
      const preferredGroupId = options?.targetGroupId;

      if (options?.component) {
        dynamicComponentMapRef.current[viewId] = options.component;
      }
      if (options?.render) {
        dynamicRenderMapRef.current[viewId] = options.render;
      }
      if (options?.mount) {
        dynamicMountMapRef.current[viewId] = options.mount;
      }
      if (options?.icon !== undefined && isValidViewIconValue(options.icon)) {
        dynamicIconMapRef.current[viewId] = options.icon;
      }

      removeViewFromPopoutList(viewId);
      recordMruView(viewId);

      const hasMetadataPatch =
        options &&
        (options.templateId !== undefined ||
          options.title !== undefined ||
          options.icon !== undefined ||
          options.badge !== undefined ||
          options.defaultRole !== undefined ||
          options.closable !== undefined ||
          options.dirty !== undefined ||
          options.pinned !== undefined ||
          options.renamable !== undefined ||
          options.preview !== undefined ||
          options.minWidth !== undefined ||
          options.maxWidth !== undefined ||
          options.minHeight !== undefined ||
          options.maxHeight !== undefined ||
          options.params !== undefined ||
          !baseViews[viewId]);

      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );

        let replacePreviewSet: Set<string> | undefined;
        const isOpeningAsPreview =
          options?.preview !== undefined
            ? options.preview
            : Boolean(baseViews[viewId]?.preview);
        if (isOpeningAsPreview) {
          replacePreviewSet = new Set<string>();
          for (const vId in baseViews) {
            const rt = prev.runtimeViews?.[vId];
            const isPrev =
              rt?.preview !== undefined ? rt.preview : Boolean(baseViews[vId]?.preview);
            const isPin =
              rt?.pinned !== undefined ? rt.pinned : Boolean(baseViews[vId]?.pinned);
            if (isPrev && !isPin) {
              replacePreviewSet.add(vId);
            }
          }
          if (prev.runtimeViews) {
            for (const vId in prev.runtimeViews) {
              const rt = prev.runtimeViews[vId];
              if (rt?.preview && !rt.pinned) {
                replacePreviewSet.add(vId);
              }
            }
          }
        }

        const res = openViewInDocumentGroupInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory,
          preferredGroupId,
          replacePreviewSet
        );
        if (!res.activeGroupId) return prev;

        let nextRuntimeViews = prev.runtimeViews;
        if (hasMetadataPatch && options) {
          const existingPatch = prev.runtimeViews?.[viewId] || {};
          const patch: RedDokiaViewMetadataPatch = { ...existingPatch };
          if (options.templateId !== undefined)
            patch.templateId = options.templateId;
          if (options.title !== undefined) patch.title = options.title;
          if (options.icon !== undefined) patch.icon = options.icon;
          if (options.badge !== undefined) patch.badge = options.badge;
          if (options.defaultRole !== undefined)
            patch.defaultRole = options.defaultRole;
          if (options.closable !== undefined) patch.closable = options.closable;
          if (options.dirty !== undefined) patch.dirty = options.dirty;
          if (options.pinned !== undefined) patch.pinned = options.pinned;
          if (options.renamable !== undefined)
            patch.renamable = options.renamable;
          if (options.preview !== undefined) patch.preview = options.preview;
          if (options.minWidth !== undefined) patch.minWidth = options.minWidth;
          if (options.maxWidth !== undefined) patch.maxWidth = options.maxWidth;
          if (options.minHeight !== undefined)
            patch.minHeight = options.minHeight;
          if (options.maxHeight !== undefined)
            patch.maxHeight = options.maxHeight;
          if (options.params !== undefined) {
            patch.params = {
              ...(existingPatch.params || {}),
              ...options.params
            };
          }
          nextRuntimeViews = {
            ...(prev.runtimeViews || {}),
            [viewId]: patch
          };
        }

        if (res.replacedViewId && nextRuntimeViews) {
          nextRuntimeViews = pruneDynamic(
            res.rootGrid,
            nextRuntimeViews,
            nextFloating
          );
        }

        return {
          ...prev,
          activeGroupId: res.activeGroupId,
          maximizedGroupId:
            prev.maximizedGroupId &&
            prev.maximizedGroupId !== res.activeGroupId
              ? null
              : prev.maximizedGroupId,
          rootGrid: res.rootGrid,
          floatingGroups: nextFloating,
          runtimeViews: nextRuntimeViews
        };
      });
    },
    [baseViews, fallbackTreeFactory, pruneDynamic, removeViewFromFloatingList, setLayoutState]
  );

  const updateViewMetadata = useCallback(
    (viewId: string, patch: RedDokiaViewMetadataPatch) => {
      if (patch.icon !== undefined && isValidViewIconValue(patch.icon)) {
        dynamicIconMapRef.current[viewId] = patch.icon;
      }
      setLayoutState(prev => {
        const existing = prev.runtimeViews?.[viewId] || {};
        const mergedPatch: RedDokiaViewMetadataPatch = {
          ...existing,
          ...patch,
          params:
            patch.params !== undefined
              ? { ...(existing.params || {}), ...patch.params }
              : existing.params
        };
        return {
          ...prev,
          runtimeViews: {
            ...(prev.runtimeViews || {}),
            [viewId]: mergedPatch
          }
        };
      });
    },
    [setLayoutState]
  );

  const renameView = useCallback(
    (viewId: string, newTitle: string) => {
      const trimmed = newTitle.trim();
      setRenamingViewId(null);
      if (!trimmed) return;
      updateViewMetadata(viewId, { title: trimmed, preview: false });
      onRenameView?.(viewId, trimmed);
    },
    [updateViewMetadata, onRenameView]
  );

  const promotePreviewView = useCallback(
    (viewId: string) => {
      updateViewMetadata(viewId, { preview: false });
    },
    [updateViewMetadata]
  );

  const pinnedViewIds = useMemo<ReadonlySet<string>>(() => {
    const set = new Set<string>();
    for (const vId in views) {
      if (views[vId]?.pinned) {
        set.add(vId);
      }
    }
    return set;
  }, [views]);

  const protectedViewIds = useMemo<ReadonlySet<string>>(() => {
    const set = new Set<string>();
    for (const vId in views) {
      const spec = views[vId];
      if (spec?.pinned || spec?.closable === false) {
        set.add(vId);
      }
    }
    return set;
  }, [views]);

  const togglePinView = useCallback(
    (viewId: string) => {
      setLayoutState(prev => {
        const currentSpec = views[viewId];
        const nextPinned = !currentSpec?.pinned;
        const existingPatch = prev.runtimeViews?.[viewId] || {};
        const nextRuntimeViews: Record<string, RedDokiaViewMetadataPatch> = {
          ...(prev.runtimeViews || {}),
          [viewId]: {
            ...existingPatch,
            pinned: nextPinned,
            preview: nextPinned ? false : existingPatch.preview
          }
        };

        const nextPinnedSet = new Set<string>();
        for (const vId in views) {
          const isPinned =
            vId === viewId ? nextPinned : Boolean(views[vId]?.pinned);
          if (isPinned) nextPinnedSet.add(vId);
        }

        const clone = cloneLayoutTree(prev.rootGrid);
        function reorderInHostGroup(node: LayoutNode): boolean {
          if (node.type === 'group') {
            const idx = node.views.indexOf(viewId);
            if (idx !== -1) {
              node.views.splice(idx, 1);
              let pinnedCount = 0;
              for (let i = 0; i < node.views.length; i++) {
                if (nextPinnedSet.has(node.views[i])) {
                  pinnedCount += 1;
                }
              }
              node.views.splice(pinnedCount, 0, viewId);
              return true;
            }
            return false;
          }
          for (let i = 0; i < node.children.length; i++) {
            if (reorderInHostGroup(node.children[i])) return true;
          }
          return false;
        }
        reorderInHostGroup(clone);

        let nextFloating = prev.floatingGroups;
        if (nextFloating && nextFloating.length > 0) {
          nextFloating = nextFloating.map(fg => {
            const idx = fg.views.indexOf(viewId);
            if (idx === -1) return fg;
            const copy = fg.views.slice();
            copy.splice(idx, 1);
            let pinnedCount = 0;
            for (let i = 0; i < copy.length; i++) {
              if (nextPinnedSet.has(copy[i])) {
                pinnedCount += 1;
              }
            }
            copy.splice(pinnedCount, 0, viewId);
            return { ...fg, views: copy };
          });
        }

        return {
          ...prev,
          rootGrid: clone,
          floatingGroups: nextFloating,
          runtimeViews: nextRuntimeViews
        };
      });
    },
    [views, setLayoutState]
  );

  const setViewDirty = useCallback(
    (viewId: string, dirty: boolean) => {
      updateViewMetadata(
        viewId,
        dirty ? { dirty: true, preview: false } : { dirty: false }
      );
    },
    [updateViewMetadata]
  );

  const performCloseViewById = useCallback(
    (viewId: string) => {
      removeViewFromPopoutList(viewId);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory,
          mruViewsRef.current
        );
        return {
          ...prev,
          rootGrid: nextRoot,
          floatingGroups: nextFloating,
          runtimeViews: pruneDynamic(
            nextRoot,
            prev.runtimeViews,
            nextFloating
          )
        };
      });
    },
    [
      fallbackTreeFactory,
      pruneDynamic,
      removeViewFromFloatingList,
      removeViewFromPopoutList,
      setLayoutState
    ]
  );

  const closeViewById = useCallback(
    (viewId: string) => {
      const spec = views[viewId];
      if (spec?.closable === false || spec?.pinned) return;
      if (onBeforeCloseView) {
        const res = onBeforeCloseView(viewId, spec);
        if (res === false) return;
        if (res && typeof (res as Promise<boolean>).then === 'function') {
          void (res as Promise<boolean>).then(allow => {
            if (allow !== false) {
              performCloseViewById(viewId);
            }
          });
          return;
        }
      }
      performCloseViewById(viewId);
    },
    [views, onBeforeCloseView, performCloseViewById]
  );

  const closeOtherViewsInGroup = useCallback(
    (groupId: string, keepViewId: string) => {
      setLayoutState(prev => {
        let nextFloating = prev.floatingGroups;
        if (nextFloating && nextFloating.some(fg => fg.id === groupId)) {
          nextFloating = nextFloating.map(fg => {
            if (fg.id !== groupId) return fg;
            const kept = fg.views.filter(
              v => v === keepViewId || protectedViewIds.has(v)
            );
            return {
              ...fg,
              views: kept.length > 0 ? kept : [keepViewId],
              activeViewId: keepViewId
            };
          });
        }
        const nextRoot = closeOtherViewsInGroupInTree(
          prev.rootGrid,
          groupId,
          keepViewId,
          fallbackTreeFactory,
          protectedViewIds
        );
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: nextRoot,
          floatingGroups: nextFloating,
          runtimeViews: pruneDynamic(
            nextRoot,
            prev.runtimeViews,
            nextFloating
          )
        };
      });
    },
    [fallbackTreeFactory, protectedViewIds, pruneDynamic, setLayoutState]
  );

  const closeViewsToRightInGroup = useCallback(
    (groupId: string, pivotViewId: string) => {
      setLayoutState(prev => {
        let nextFloating = prev.floatingGroups;
        if (nextFloating && nextFloating.some(fg => fg.id === groupId)) {
          nextFloating = nextFloating.map(fg => {
            if (fg.id !== groupId) return fg;
            const pivotIdx = fg.views.indexOf(pivotViewId);
            if (pivotIdx === -1) return fg;
            const kept = fg.views.filter(
              (v, idx) => idx <= pivotIdx || protectedViewIds.has(v)
            );
            const nextActive =
              fg.activeViewId && kept.includes(fg.activeViewId)
                ? fg.activeViewId
                : resolveNextActiveViewByMru(
                    kept,
                    pivotIdx,
                    mruViewsRef.current
                  ) || pivotViewId;
            return {
              ...fg,
              views: kept,
              activeViewId: nextActive
            };
          });
        }
        const nextRoot = closeViewsToRightInGroupInTree(
          prev.rootGrid,
          groupId,
          pivotViewId,
          fallbackTreeFactory,
          protectedViewIds,
          mruViewsRef.current
        );
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: nextRoot,
          floatingGroups: nextFloating,
          runtimeViews: pruneDynamic(
            nextRoot,
            prev.runtimeViews,
            nextFloating
          )
        };
      });
    },
    [fallbackTreeFactory, protectedViewIds, pruneDynamic, setLayoutState]
  );

  const closeSavedViewsInGroup = useCallback(
    (groupId: string) => {
      const keepSet = new Set<string>(protectedViewIds);
      for (const vId in views) {
        if (views[vId]?.dirty) {
          keepSet.add(vId);
        }
      }
      setLayoutState(prev => {
        let nextFloating = prev.floatingGroups;
        if (nextFloating && nextFloating.some(fg => fg.id === groupId)) {
          const updated: RedDokiaFloatingGroup[] = [];
          for (let i = 0; i < nextFloating.length; i++) {
            const fg = nextFloating[i];
            if (fg.id !== groupId) {
              updated.push(fg);
              continue;
            }
            const kept = fg.views.filter(v => keepSet.has(v));
            if (kept.length > 0) {
              updated.push({
                ...fg,
                views: kept,
                activeViewId:
                  fg.activeViewId && kept.includes(fg.activeViewId)
                    ? fg.activeViewId
                    : resolveNextActiveViewByMru(
                        kept,
                        kept.length - 1,
                        mruViewsRef.current
                      )
              });
            }
          }
          nextFloating = updated.length > 0 ? updated : undefined;
        }
        const nextRoot = closeSavedViewsInGroupInTree(
          prev.rootGrid,
          groupId,
          fallbackTreeFactory,
          keepSet,
          mruViewsRef.current
        );
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: nextRoot,
          floatingGroups: nextFloating,
          runtimeViews: pruneDynamic(
            nextRoot,
            prev.runtimeViews,
            nextFloating
          )
        };
      });
    },
    [views, fallbackTreeFactory, protectedViewIds, pruneDynamic, setLayoutState]
  );

  const closeAllViewsInGroup = useCallback(
    (groupId: string) => {
      setLayoutState(prev => {
        let nextFloating = prev.floatingGroups;
        if (nextFloating && nextFloating.some(fg => fg.id === groupId)) {
          const updated: RedDokiaFloatingGroup[] = [];
          for (let i = 0; i < nextFloating.length; i++) {
            const fg = nextFloating[i];
            if (fg.id !== groupId) {
              updated.push(fg);
              continue;
            }
            const kept = fg.views.filter(v => protectedViewIds.has(v));
            if (kept.length > 0) {
              updated.push({
                ...fg,
                views: kept,
                activeViewId:
                  fg.activeViewId && kept.includes(fg.activeViewId)
                    ? fg.activeViewId
                    : resolveNextActiveViewByMru(
                        kept,
                        kept.length - 1,
                        mruViewsRef.current
                      )
              });
            }
          }
          nextFloating = updated.length > 0 ? updated : undefined;
        }
        const nextRoot = closeAllViewsInGroupInTree(
          prev.rootGrid,
          groupId,
          fallbackTreeFactory,
          protectedViewIds,
          mruViewsRef.current
        );
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: nextRoot,
          floatingGroups: nextFloating,
          runtimeViews: pruneDynamic(
            nextRoot,
            prev.runtimeViews,
            nextFloating
          )
        };
      });
    },
    [fallbackTreeFactory, protectedViewIds, pruneDynamic, setLayoutState]
  );

  const dockViewToTarget = useCallback(
    (viewId: string, targetGroupId: string, zone: DockZone) => {
      const defaultRole = views[viewId]?.defaultRole || 'any';
      removeViewFromPopoutList(viewId);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const res = dockViewToTargetInTree(
          prev.rootGrid,
          viewId,
          targetGroupId,
          zone,
          defaultRole,
          fallbackTreeFactory
        );
        return {
          ...prev,
          activeGroupId: res.activeGroupId,
          maximizedGroupId: null,
          rootGrid: res.rootGrid,
          floatingGroups: nextFloating
        };
      });
    },
    [
      views,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      removeViewFromPopoutList,
      setLayoutState
    ]
  );

  const dockViewToEdge = useCallback(
    (viewId: string, slot: EdgeSlot) => {
      removeViewFromPopoutList(viewId);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const res = dockViewToEdgeSlotInTree(
          prev.rootGrid,
          viewId,
          slot,
          fallbackTreeFactory
        );
        return {
          ...prev,
          activeGroupId: res.activeGroupId,
          maximizedGroupId: null,
          rootGrid: res.rootGrid,
          floatingGroups: nextFloating
        };
      });
    },
    [
      fallbackTreeFactory,
      removeViewFromFloatingList,
      removeViewFromPopoutList,
      setLayoutState
    ]
  );

  const dockViewToRootEdge = useCallback(
    (viewId: string, zone: Exclude<DockZone, 'center'>) => {
      const defaultRole = views[viewId]?.defaultRole || 'any';
      removeViewFromPopoutList(viewId);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const res = dockViewToRootEdgeInTree(
          prev.rootGrid,
          viewId,
          zone,
          defaultRole,
          fallbackTreeFactory
        );
        return {
          ...prev,
          activeGroupId: res.activeGroupId,
          maximizedGroupId: null,
          rootGrid: res.rootGrid,
          floatingGroups: nextFloating
        };
      });
    },
    [
      views,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      removeViewFromPopoutList,
      setLayoutState
    ]
  );

  const swapGroups = useCallback(
    (sourceGroupId: string, targetGroupId: string) => {
      setLayoutState(prev => ({
        ...prev,
        activeGroupId: targetGroupId,
        maximizedGroupId: null,
        rootGrid: swapGroupsInTree(prev.rootGrid, sourceGroupId, targetGroupId)
      }));
    },
    [setLayoutState]
  );

  const equalizeSplit = useCallback((splitId: string) => {
    setLayoutState(prev => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId)
    }));
  }, [setLayoutState]);

  const resetLayout = useCallback(() => {
    dynamicComponentMapRef.current = {};
    dynamicRenderMapRef.current = {};
    dynamicMountMapRef.current = {};
    dynamicIconMapRef.current = {};
    setPopoutWindows([]);
    const nextTree = fallbackTreeFactory();
    const nextActiveGroupId = resolveInitialActiveGroupId(
      nextTree,
      defaultActiveGroupId
    );
    setLayoutState(prev => ({
      ...prev,
      activeGroupId: nextActiveGroupId,
      maximizedGroupId: null,
      edgeDrawerSlots: initialEdgeDrawerSlots,
      rootGrid: nextTree,
      floatingGroups: undefined,
      runtimeViews: undefined
    }));
    showToast(
      localeStrings.toastLayoutReset ||
        '레이아웃이 기본 상태로 초기화되었습니다.'
    );
  }, [
    defaultActiveGroupId,
    fallbackTreeFactory,
    initialEdgeDrawerSlots,
    localeStrings.toastLayoutReset,
    setLayoutState,
    showToast
  ]);

  const registerView = useCallback(
    <TParams = Record<string, any>>(
      spec: RedDokiaViewSpec<TParams>,
      options?: { open?: boolean; targetGroupId?: string }
    ) => {
      if (spec.component) {
        dynamicComponentMapRef.current[spec.id] = spec.component;
      }
      if (spec.render) {
        dynamicRenderMapRef.current[spec.id] = spec.render;
      }
      if (spec.mount) {
        dynamicMountMapRef.current[spec.id] = spec.mount;
      }
      if (spec.icon !== undefined && isValidViewIconValue(spec.icon)) {
        dynamicIconMapRef.current[spec.id] = spec.icon;
      }
      if (options?.open !== false) {
        openViewInDocumentGroup(spec.id, {
          targetGroupId: options?.targetGroupId,
          templateId: spec.templateId,
          title: spec.title,
          icon: spec.icon,
          badge: spec.badge,
          defaultRole: spec.defaultRole,
          closable: spec.closable,
          dirty: spec.dirty,
          pinned: spec.pinned,
          renamable: spec.renamable,
          preview: spec.preview,
          params: spec.params,
          component: spec.component,
          render: spec.render,
          mount: spec.mount
        });
      } else {
        updateViewMetadata(spec.id, {
          templateId: spec.templateId,
          title: spec.title,
          icon: spec.icon,
          badge: spec.badge,
          defaultRole: spec.defaultRole,
          closable: spec.closable,
          dirty: spec.dirty,
          pinned: spec.pinned,
          renamable: spec.renamable,
          preview: spec.preview,
          params: spec.params
        });
      }
    },
    [openViewInDocumentGroup, updateViewMetadata]
  );

  const toggleLeftColumn = useCallback(() => {
    autoCollapsedRef.current.delete('left');
    setLayoutState(prev => {
      const scanned = scanEdgeGroups(prev.rootGrid);
      const targetId =
        scanned.leftCol?.id || scanned.leftTop?.id || scanned.leftBottom?.id;
      if (!targetId) return prev;
      return {
        ...prev,
        maximizedGroupId: null,
        rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
      };
    });
  }, [setLayoutState]);

  const toggleRightColumn = useCallback(() => {
    autoCollapsedRef.current.delete('right');
    setLayoutState(prev => {
      const scanned = scanEdgeGroups(prev.rootGrid);
      const targetId =
        scanned.rightCol?.id || scanned.rightTop?.id || scanned.rightBottom?.id;
      if (!targetId) return prev;
      return {
        ...prev,
        maximizedGroupId: null,
        rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
      };
    });
  }, [setLayoutState]);

  const quickSplitGroup = useCallback(
    (
      groupId: string,
      direction: LayoutOrientation,
      explicitViewId?: string
    ) => {
      const targetZone: DockZone =
        direction === 'horizontal' ? 'right' : 'bottom';
      const floatingTarget = layoutState.floatingGroups?.find(
        fg => fg.id === groupId
      );
      const group = geometry.groupRects[groupId]?.node;
      const sourceViews = floatingTarget ? floatingTarget.views : group?.views;
      const sourceActiveViewId = floatingTarget
        ? floatingTarget.activeViewId
        : group?.activeViewId;
      if (!sourceViews || sourceViews.length === 0) return;

      const splitTargetGroupId = floatingTarget
        ? Object.keys(geometry.groupRects).find(
            gId =>
              !geometry.groupRects[gId].collapsed &&
              !geometry.groupRects[gId].node.edgeSlot
          ) ||
          Object.keys(geometry.groupRects)[0] ||
          resolveInitialActiveGroupId(
            liveTreeRef.current,
            defaultActiveGroupId
          )
        : groupId;

      if (sourceViews.length >= 2) {
        const viewToMove =
          explicitViewId && sourceViews.includes(explicitViewId)
            ? explicitViewId
            : sourceActiveViewId || sourceViews[sourceViews.length - 1];
        if (viewToMove) {
          dockViewToTarget(viewToMove, splitTargetGroupId, targetZone);
        }
        return;
      }

      const soleViewId = sourceViews[0];
      const soleSpec = views[soleViewId];

      if (onDuplicateView) {
        const customDup = onDuplicateView(soleViewId, groupId, direction);
        if (!customDup) return;
        if (typeof customDup === 'string') {
          dockViewToTarget(customDup, splitTargetGroupId, targetZone);
        } else {
          registerView(customDup, { open: false });
          dockViewToTarget(customDup.id, splitTargetGroupId, targetZone);
        }
        return;
      }

      if (!soleSpec) return;
      const dupId = `${soleViewId}__split_${Date.now().toString(36).slice(-4)}`;
      const templateId = soleSpec.templateId || (baseViews[soleViewId] ? soleViewId : undefined);
      registerView(
        {
          ...soleSpec,
          id: dupId,
          templateId,
          title: `${soleSpec.title || soleViewId} (Split)`,
          closable: true
        },
        { open: false }
      );
      dockViewToTarget(dupId, splitTargetGroupId, targetZone);
    },
    [
      layoutState.floatingGroups,
      geometry,
      defaultActiveGroupId,
      views,
      baseViews,
      onDuplicateView,
      registerView,
      dockViewToTarget
    ]
  );

  const focusAdjacentGroup = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down'): string | null => {
      const targetId = findAdjacentGroupId(
        geometry.groupRects,
        liveStateRef.current.activeGroupId,
        direction
      );
      if (!targetId) return null;
      setLayoutState(prev => ({
        ...prev,
        activeGroupId: targetId
      }));
      const targetG = geometry.groupRects[targetId]?.node;
      const activeViewId = targetG?.activeViewId || targetG?.views[0];
      if (activeViewId) {
        recordMruView(activeViewId);
        const listEl = tabListDomRefs.current[targetId];
        const tabEl = listEl?.querySelector(
          `[data-reddokia-tab-id="${activeViewId}"]`
        ) as HTMLElement | null;
        tabEl?.focus();
      }
      return targetId;
    },
    [geometry.groupRects, recordMruView, setLayoutState]
  );

  const moveActiveViewToAdjacentGroup = useCallback(
    (direction: 'left' | 'right' | 'up' | 'down'): boolean => {
      const currentGroupId = liveStateRef.current.activeGroupId;
      const currentGroup = geometry.groupRects[currentGroupId]?.node;
      const activeViewId = currentGroup?.activeViewId;
      if (!activeViewId) return false;
      const targetId = findAdjacentGroupId(
        geometry.groupRects,
        currentGroupId,
        direction
      );
      if (!targetId) return false;
      dockViewToTarget(activeViewId, targetId, 'center');
      return true;
    },
    [geometry.groupRects, dockViewToTarget]
  );

  const dockBackPopoutView = useCallback(
    (viewId: string, preferredGroupId?: string, singleTabOnly?: boolean) => {
      if (!singleTabOnly) {
        const targetPopout = popoutWindows.find(
          pw => pw.viewId === viewId || (pw.views && pw.views.includes(viewId))
        );
        if (targetPopout && targetPopout.views && targetPopout.views.length > 1) {
          const idsToRestore = targetPopout.views.slice();
          const activeToRestore = targetPopout.viewId;
          setPopoutWindows(prev => prev.filter(pw => pw !== targetPopout));
          recordMruView(activeToRestore);

          setLayoutState(prev => {
            let nextRoot = prev.rootGrid;
            let nextFloating = prev.floatingGroups;
            let lastActiveGroupId = prev.activeGroupId;
            for (let i = 0; i < idsToRestore.length; i++) {
              const vId = idsToRestore[i];
              nextFloating = removeViewFromFloatingList(nextFloating, vId);
              const res = openViewInDocumentGroupInTree(
                nextRoot,
                vId,
                fallbackTreeFactory,
                preferredGroupId || lastActiveGroupId
              );
              nextRoot = res.rootGrid;
              if (res.activeGroupId) {
                lastActiveGroupId = res.activeGroupId;
              }
            }
            if (activeToRestore && idsToRestore.includes(activeToRestore)) {
              const resActive = openViewInDocumentGroupInTree(
                nextRoot,
                activeToRestore,
                fallbackTreeFactory,
                lastActiveGroupId
              );
              nextRoot = resActive.rootGrid;
              if (resActive.activeGroupId) {
                lastActiveGroupId = resActive.activeGroupId;
              }
            }
            return {
              ...prev,
              activeGroupId: lastActiveGroupId,
              maximizedGroupId:
                prev.maximizedGroupId &&
                prev.maximizedGroupId !== lastActiveGroupId
                  ? null
                  : prev.maximizedGroupId,
              rootGrid: nextRoot,
              floatingGroups: nextFloating
            };
          });
          return;
        }
      }
      openViewInDocumentGroup(viewId, preferredGroupId);
    },
    [
      popoutWindows,
      openViewInDocumentGroup,
      setPopoutWindows,
      recordMruView,
      setLayoutState,
      removeViewFromFloatingList,
      fallbackTreeFactory
    ]
  );

  const setGroupOptions = useCallback(
    (
      groupId: string,
      options: { showHeader?: boolean; locked?: boolean }
    ) => {
      setLayoutState(prev => {
        const clone = cloneLayoutTree(prev.rootGrid);
        let updated = false;
        function applyOptions(node: LayoutNode) {
          if (node.type === 'group') {
            if (node.id === groupId) {
              if (options.showHeader !== undefined) {
                node.showHeader = options.showHeader;
              }
              if (options.locked !== undefined) {
                node.locked = options.locked;
              }
              updated = true;
            }
            return;
          }
          for (let i = 0; i < node.children.length; i++) {
            applyOptions(node.children[i]);
          }
        }
        applyOptions(clone);
        if (!updated) return prev;
        return {
          ...prev,
          rootGrid: clone
        };
      });
    },
    [setLayoutState]
  );

  // Imperative RedDokiaController API exposed via ref and onReady
  const controller = useMemo<RedDokiaController>(
    () => ({
      openView: (
        viewId: string,
        targetGroupOrOptions?: string | RedDokiaOpenViewOptions
      ) => openViewInDocumentGroup(viewId, targetGroupOrOptions),
      updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) =>
        updateViewMetadata(viewId, patch),
      registerView: (spec, options) => registerView(spec, options),
      togglePinView: (viewId: string) => togglePinView(viewId),
      setViewDirty: (viewId: string, dirty: boolean) =>
        setViewDirty(viewId, dirty),
      renameView: (viewId: string, newTitle: string) =>
        renameView(viewId, newTitle),
      promotePreviewView: (viewId: string) => promotePreviewView(viewId),
      closeView: (viewId: string) => closeViewById(viewId),
      closeOtherViews: (groupId: string, keepViewId: string) =>
        closeOtherViewsInGroup(groupId, keepViewId),
      closeViewsToRight: (groupId: string, pivotViewId: string) =>
        closeViewsToRightInGroup(groupId, pivotViewId),
      closeSavedViews: (groupId: string) => closeSavedViewsInGroup(groupId),
      closeAllViews: (groupId: string) => closeAllViewsInGroup(groupId),
      activateView: (viewId: string) => openViewInDocumentGroup(viewId),
      splitGroup: (groupId: string, direction: LayoutOrientation) =>
        quickSplitGroup(groupId, direction),
      dockViewToGroup: (
        viewId: string,
        targetGroupId: string,
        zone: DockZone
      ) => dockViewToTarget(viewId, targetGroupId, zone),
      dockViewToRootEdge: (
        viewId: string,
        zone: Exclude<DockZone, 'center'>
      ) => dockViewToRootEdge(viewId, zone),
      dockViewToEdge: (viewId: string, slot: EdgeSlot) =>
        dockViewToEdge(viewId, slot),
      floatView: (viewId: string, rect?: Partial<Rect>) =>
        floatView(viewId, rect),
      floatGroup: (groupId: string, rect?: Partial<Rect>) =>
        floatGroup(groupId, rect),
      redockFloatingGroup: (floatingId: string, preferredGroupId?: string) =>
        redockFloatingGroup(floatingId, preferredGroupId),
      toggleFloatingCollapse: (floatingId: string) =>
        toggleFloatingCollapse(floatingId),
      toggleFloatingMaximize: (floatingId: string) =>
        toggleFloatingMaximize(floatingId),
      popoutView: (viewId: string, rect?: Partial<Rect>) =>
        popoutView(viewId, rect),
      popoutGroup: (groupId: string, rect?: Partial<Rect>) =>
        popoutGroup(groupId, rect),
      getPopoutViewIds: () => allPopoutViewIds.slice(),
      dockBackPopoutView: (
        viewId: string,
        preferredGroupId?: string,
        singleTabOnly?: boolean
      ) => dockBackPopoutView(viewId, preferredGroupId, singleTabOnly),
      setGroupOptions: (
        groupId: string,
        options: { showHeader?: boolean; locked?: boolean }
      ) => setGroupOptions(groupId, options),
      swapGroups: (sourceGroupId: string, targetGroupId: string) =>
        swapGroups(sourceGroupId, targetGroupId),
      focusAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') =>
        Boolean(focusAdjacentGroup(direction)),
      moveActiveViewToAdjacentGroup: (
        direction: 'left' | 'right' | 'up' | 'down'
      ) => moveActiveViewToAdjacentGroup(direction),
      toggleGroupCollapse: (groupId: string) => toggleGroupCollapse(groupId),
      toggleEdgeSlot: (slot: EdgeSlot) => toggleEdgeSlot(slot),
      toggleEdgeSlotDrawer: (slot: EdgeSlot) => toggleEdgeSlotDrawer(slot),
      isEdgeSlotDrawer: (slot: EdgeSlot) => isEdgeSlotDrawer(slot),
      toggleLeftColumn: () => toggleLeftColumn(),
      toggleRightColumn: () => toggleRightColumn(),
      toggleMaximizeGroup: (groupId?: string) => toggleMaximizeGroup(groupId),
      equalizeSplit: (splitId: string) => equalizeSplit(splitId),
      resetLayout: () => resetLayout(),
      setTheme: (themeId: string) =>
        setLayoutState(p => ({ ...p, themeId })),
      setLocale: (nextLocale: RedDokiaLocale) => setActiveLocale(nextLocale),
      getLocale: () => activeLocale,
      openCommandPalette: () => {
        setCommandQuery('');
        setSelectedCommandIdx(0);
        setCommandPaletteOpen(true);
      },
      exportLayoutJson: () =>
        createSerializedSnapshotJson(
          liveStateRef.current,
          String(storageVersion),
          allPopoutViewIds.length > 0 ? allPopoutViewIds : undefined,
          fallbackTreeFactory
        ),
      importLayoutJson: (json: string) => {
        const restored = parseAndReconcileSnapshot(json, {
          storageVersion: String(storageVersion),
          requireVersionMatch: false,
          baseViews,
          fallbackTreeFactory,
          defaultThemeId,
          showStatusBar,
          defaultActiveGroupId: resolveInitialActiveGroupId(
            liveTreeRef.current,
            defaultActiveGroupId
          ),
          existingState: liveStateRef.current,
          hasDirectDynamicComponent,
          onCleanupViewId: cleanupViewRefs
        });
        if (!restored) return false;
        setLayoutState(restored);
        return true;
      },
      getLayoutState: () => liveStateRef.current,
      getState: () => liveStateRef.current,
      undoLayout: () => undoLayout(),
      redoLayout: () => redoLayout(),
      canUndoLayout: () => historyRef.current.canUndo(),
      canUndo: () => historyRef.current.canUndo(),
      canRedoLayout: () => historyRef.current.canRedo(),
      canRedo: () => historyRef.current.canRedo(),
      splitActiveGroup: (direction: LayoutOrientation, newViewId?: string) =>
        quickSplitGroup(liveStateRef.current.activeGroupId, direction, newViewId),
      toggleGroupLock: (groupId?: string) => {
        const targetId = groupId || liveStateRef.current.activeGroupId;
        if (!targetId) return;
        const curLocked = Boolean(geometry.groupRects[targetId]?.node.locked);
        setGroupOptions(targetId, { locked: !curLocked });
      },
      redockFloatingView: (viewId: string, preferredGroupId?: string) =>
        openViewInDocumentGroup(viewId, preferredGroupId),
      toggleFloatingMinimize: (floatingId: string) =>
        toggleFloatingCollapse(floatingId),
      closeAllViewsInGroup: (groupId?: string) =>
        closeAllViewsInGroup(groupId || liveStateRef.current.activeGroupId),
      focusNextGroup: (reverse?: boolean) => {
        const visibleGroups = Object.values(geometry.groupRects).filter(
          g => !g.collapsed
        );
        if (visibleGroups.length === 0) return;
        const curIdx = visibleGroups.findIndex(
          g => g.node.id === liveStateRef.current.activeGroupId
        );
        const delta = reverse ? -1 : 1;
        const nextIdx =
          curIdx === -1
            ? 0
            : (curIdx + delta + visibleGroups.length) % visibleGroups.length;
        const nextGroup = visibleGroups[nextIdx];
        if (nextGroup) {
          setLayoutState(prev => ({
            ...prev,
            activeGroupId: nextGroup.node.id
          }));
        }
      },
      focusLastRecentView: () => {
        const mru = mruViewsRef.current;
        if (mru.length >= 2) {
          openViewInDocumentGroup(mru[1]);
        } else if (mru.length === 1) {
          openViewInDocumentGroup(mru[0]);
        }
      }
    }),
    [
      openViewInDocumentGroup,
      updateViewMetadata,
      registerView,
      togglePinView,
      setViewDirty,
      renameView,
      promotePreviewView,
      closeViewById,
      closeOtherViewsInGroup,
      closeViewsToRightInGroup,
      closeSavedViewsInGroup,
      closeAllViewsInGroup,
      quickSplitGroup,
      dockViewToTarget,
      dockViewToRootEdge,
      dockViewToEdge,
      floatView,
      floatGroup,
      redockFloatingGroup,
      toggleFloatingCollapse,
      toggleFloatingMaximize,
      popoutView,
      popoutGroup,
      allPopoutViewIds,
      dockBackPopoutView,
      setGroupOptions,
      swapGroups,
      focusAdjacentGroup,
      moveActiveViewToAdjacentGroup,
      toggleGroupCollapse,
      toggleEdgeSlot,
      toggleEdgeSlotDrawer,
      isEdgeSlotDrawer,
      toggleLeftColumn,
      toggleRightColumn,
      toggleMaximizeGroup,
      equalizeSplit,
      resetLayout,
      setLayoutState,
      activeLocale,
      storageVersion,
      baseViews,
      fallbackTreeFactory,
      defaultThemeId,
      showStatusBar,
      defaultActiveGroupId,
      hasDirectDynamicComponent,
      cleanupViewRefs,
      undoLayout,
      redoLayout
    ]
  );

  useImperativeHandle(ref, () => controller, [controller]);

  useEffect(() => {
    onReady?.(controller);
  }, [onReady, controller]);

  const handleToggleCommandPalette = useCallback(() => {
    setCommandQuery('');
    setSelectedCommandIdx(0);
    setCommandPaletteOpen(prev => !prev);
  }, []);

  const handleEscapeAllOverlays = useCallback(() => {
    setOpenMenu(null);
    setOpenOverflowGroupId(null);
    setTabContextMenu(null);
    setRenamingViewId(null);
    setCommandPaletteOpen(false);
  }, []);

  // Wire keyboard shortcuts and 120fps Direct-DOM pointer interaction hooks
  useWorkbenchShortcuts({
    enableShortcuts,
    groupRects: geometry.groupRects,
    floatingGroups: layoutState.floatingGroups,
    activeGroupId: layoutState.activeGroupId,
    workbenchContainerRef,
    toggleEdgeSlot,
    toggleMaximizeGroup,
    openViewInDocumentGroup,
    onActivateFloatingTab: handleActivateFloatingTab,
    closeViewById,
    floatView,
    focusAdjacentGroup,
    undoLayout,
    redoLayout,
    onToggleCommandPalette: handleToggleCommandPalette,
    onEscapeAllOverlays: handleEscapeAllOverlays
  });

  const {
    handleSashPointerDown,
    handleCornerSashPointerDown,
    handleSashKeyDown
  } = useSashResizeHandlers({
    containerSize,
    islandGap: activeTheme.islandGap,
    nodeRects: geometry.nodeRects,
    views,
    liveTreeRef,
    liveStateRef,
    groupDomRefs,
    viewDomRefs,
    sashDomRefs,
    cornerSashDomRefs,
    emitChangedViewResizes,
    setLayoutState,
    fallbackTreeFactory,
    equalizeSplit
  });

  const {
    promoteFloatingWindowFocus,
    handleFloatingWindowMoveDown,
    handleFloatingWindowResizeDown
  } = useFloatingWindowHandlers({
    containerSize,
    views,
    floatingGroups: layoutState.floatingGroups,
    floatingGroupDomRefs,
    viewDomRefs,
    setLayoutState,
    emitSingleViewResize
  });

  const { startDockDragSession, handleTabPointerDown } = useDockDragSession({
    containerSize,
    groupRects: geometry.groupRects,
    views,
    pinnedViewIds,
    liveStateRef,
    workbenchContainerRef,
    edgeBucketDomRefs,
    tabListDomRefs,
    dropPreviewDomRef,
    dropPreviewLabelDomRef,
    tabInsertPinDomRef,
    compassClusterDomRef,
    compassRootDomRef,
    dragGhostDomRef,
    setDraggingTabInfo,
    setLayoutState,
    fallbackTreeFactory,
    removeViewFromFloatingList,
    dockViewToEdge,
    dockViewToRootEdge,
    dockViewToTarget,
    floatView,
    floatGroup,
    closeViewById,
    showToast,
    localeStrings
  });

  const { handleDrawerResizePointerDown } = useDrawerResizeHandlers({
    containerSize,
    islandGap: activeTheme.islandGap,
    views,
    groupDomRefs,
    viewDomRefs,
    emitSingleViewResize,
    setLayoutState
  });

  const edgeGroups = useMemo(
    () => scanEdgeGroups(layoutState.rootGrid),
    [layoutState.rootGrid]
  );

  const viewIds = useMemo(() => Object.keys(views), [views]);

  // Track lazily activated views and reparent persistent host nodes without unmounting
  const activatedViewsRef = useRef<Set<string>>(new Set());
  const mountedViewIds = useMemo<string[]>(() => {
    const openSet = new Set<string>();
    const activeSet = activatedViewsRef.current;

    function scanTree(node: LayoutNode) {
      if (node.type === 'group') {
        for (let i = 0; i < node.views.length; i++) {
          const vId = node.views[i];
          openSet.add(vId);
          if (node.activeViewId === vId || views[vId]?.eagerMount) {
            activeSet.add(vId);
          }
        }
      } else {
        for (let i = 0; i < node.children.length; i++) {
          scanTree(node.children[i]);
        }
      }
    }
    scanTree(layoutState.rootGrid);

    if (layoutState.floatingGroups) {
      for (let i = 0; i < layoutState.floatingGroups.length; i++) {
        const fg = layoutState.floatingGroups[i];
        for (let j = 0; j < fg.views.length; j++) {
          const vId = fg.views[j];
          openSet.add(vId);
          if (fg.activeViewId === vId || views[vId]?.eagerMount) {
            activeSet.add(vId);
          }
        }
      }
    }

    const popoutSet = new Set<string>();
    for (let i = 0; i < popoutWindows.length; i++) {
      const pw = popoutWindows[i];
      if (pw.views && pw.views.length > 0) {
        for (let j = 0; j < pw.views.length; j++) {
          popoutSet.add(pw.views[j]);
          activeSet.add(pw.views[j]);
        }
      } else {
        popoutSet.add(pw.viewId);
        activeSet.add(pw.viewId);
      }
    }

    for (const trackedId of activeSet) {
      if (!openSet.has(trackedId) && !popoutSet.has(trackedId)) {
        activeSet.delete(trackedId);
        delete viewDomRefs.current[trackedId];
        delete viewHostElementsRef.current[trackedId];
        delete prevViewDimsRef.current[trackedId];
      }
    }

    const result: string[] = [];
    for (let i = 0; i < viewIds.length; i++) {
      const vId = viewIds[i];
      if ((openSet.has(vId) || popoutSet.has(vId)) && activeSet.has(vId)) {
        result.push(vId);
      }
    }
    return result;
  }, [
    layoutState.rootGrid,
    layoutState.floatingGroups,
    popoutWindows,
    views,
    viewIds
  ]);

  useLayoutEffect(() => {
    const popoutSet = new Set(popoutWindows.map(pw => pw.viewId));
    for (let i = 0; i < mountedViewIds.length; i++) {
      const vId = mountedViewIds[i];
      if (popoutSet.has(vId)) continue;
      const frameEl = viewDomRefs.current[vId];
      const hostEl = getOrCreateViewHostElement(vId);
      if (frameEl && hostEl && hostEl.parentNode !== frameEl) {
        frameEl.appendChild(hostEl);
      }
    }
  }, [mountedViewIds, popoutWindows, getOrCreateViewHostElement]);

  const groupRectList = useMemo(
    () => Object.values(geometry.groupRects),
    [geometry.groupRects]
  );
  const themeList = useMemo(() => Object.values(themes), [themes]);

  const { filteredCommands } = useWorkbenchCommands({
    viewIds,
    views,
    activeGroupId: layoutState.activeGroupId,
    maximizedGroupId: layoutState.maximizedGroupId,
    themeList,
    presets,
    defaultLayout,
    externalCommands,
    commandQuery,
    localeStrings,
    openViewInDocumentGroup,
    quickSplitGroup,
    toggleMaximizeGroup,
    toggleEdgeSlot,
    toggleEdgeSlotDrawer,
    focusAdjacentGroup,
    resetLayout,
    undoLayout,
    redoLayout,
    setLayoutState,
    showToast
  });

  const activeFloatingGroup = layoutState.floatingGroups?.find(
    fg => fg.id === layoutState.activeGroupId
  );
  const activeViewIdForStatus =
    geometry.groupRects[layoutState.activeGroupId]?.node?.activeViewId ||
    activeFloatingGroup?.activeViewId ||
    '';
  const activeViewTitle =
    views[activeViewIdForStatus]?.title || layoutState.activeGroupId;

  const visibleGroupCount = groupRectList.filter(g => !g.collapsed).length;

  const handleActivateGroup = useCallback(
    (groupId: string) => {
      setLayoutState(prev => {
        const clickedRect = geometry.groupRects[groupId];
        const isClickedDrawer = Boolean(clickedRect?.drawer);
        let nextRoot = prev.rootGrid;

        if (!isClickedDrawer && prev.edgeDrawerSlots) {
          let collapsedAnyDrawer = false;
          const clone = cloneLayoutTree(prev.rootGrid);
          function collapseOpenDrawers(node: LayoutNode) {
            if (node.type === 'group') {
              if (
                node.edgeSlot &&
                prev.edgeDrawerSlots?.[node.edgeSlot] &&
                !node.collapsed
              ) {
                node.collapsed = true;
                collapsedAnyDrawer = true;
              }
            } else {
              for (let i = 0; i < node.children.length; i++) {
                collapseOpenDrawers(node.children[i]);
              }
            }
          }
          collapseOpenDrawers(clone);
          if (collapsedAnyDrawer) {
            nextRoot = clone;
          }
        }

        if (prev.activeGroupId === groupId && nextRoot === prev.rootGrid) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: nextRoot
        };
      });
    },
    [geometry.groupRects, setLayoutState]
  );

  const handleActivateGridTab = useCallback(
    (groupId: string, viewId: string) => {
      recordMruView(viewId);
      setLayoutState(prev => {
        const clone = cloneLayoutTree(prev.rootGrid);
        function activate(n: LayoutNode) {
          if (n.type === 'group' && n.id === groupId) {
            n.activeViewId = viewId;
          } else if (n.type === 'split') {
            for (let i = 0; i < n.children.length; i++) {
              activate(n.children[i]);
            }
          }
        }
        activate(clone);
        return {
          ...prev,
          activeGroupId: groupId,
          rootGrid: clone
        };
      });
    },
    [recordMruView, setLayoutState]
  );

  const rootCssVars = useMemo(() => {
    const vars: Record<string, string> = {};
    if (activeTheme.shellBg) vars['--rd-shell-bg'] = activeTheme.shellBg;
    if (activeTheme.toolbarBg) vars['--rd-toolbar-bg'] = activeTheme.toolbarBg;
    if (activeTheme.stripeBg) vars['--rd-stripe-bg'] = activeTheme.stripeBg;
    if (activeTheme.groupHeaderBg)
      vars['--rd-group-header-bg'] = activeTheme.groupHeaderBg;
    if (activeTheme.editorBg) vars['--rd-editor-bg'] = activeTheme.editorBg;
    if (activeTheme.panelBg) vars['--rd-panel-bg'] = activeTheme.panelBg;
    if (activeTheme.border) vars['--rd-border'] = activeTheme.border;
    if (activeTheme.accent) vars['--rd-accent'] = activeTheme.accent;
    if (activeTheme.accentTeal)
      vars['--rd-accent-teal'] = activeTheme.accentTeal;
    if (activeTheme.textMain) vars['--rd-text-main'] = activeTheme.textMain;
    if (activeTheme.textMuted) vars['--rd-text-muted'] = activeTheme.textMuted;
    if (activeTheme.tabActiveBg)
      vars['--rd-tab-active-bg'] = activeTheme.tabActiveBg;
    if (activeTheme.islandRadius)
      vars['--rd-island-radius'] = activeTheme.islandRadius;
    if (activeTheme.fontSans) vars['--rd-font-sans'] = activeTheme.fontSans;
    if (activeTheme.fontMono) vars['--rd-font-mono'] = activeTheme.fontMono;
    if (activeTheme.colorWarning)
      vars['--rd-color-warning'] = activeTheme.colorWarning;
    if (activeTheme.colorSuccess)
      vars['--rd-color-success'] = activeTheme.colorSuccess;
    if (activeTheme.colorDanger)
      vars['--rd-color-danger'] = activeTheme.colorDanger;
    return vars as React.CSSProperties;
  }, [activeTheme]);

  const allOpenViewMap = useMemo(() => {
    const map: Record<string, boolean> = {};
    for (const vId in geometry.viewRects) {
      map[vId] = true;
    }
    if (layoutState.floatingGroups) {
      for (let i = 0; i < layoutState.floatingGroups.length; i++) {
        const fg = layoutState.floatingGroups[i];
        for (let j = 0; j < fg.views.length; j++) {
          map[fg.views[j]] = true;
        }
      }
    }
    for (let i = 0; i < popoutWindows.length; i++) {
      const pw = popoutWindows[i];
      if (pw.views && pw.views.length > 0) {
        for (let j = 0; j < pw.views.length; j++) {
          map[pw.views[j]] = true;
        }
      } else if (pw.viewId) {
        map[pw.viewId] = true;
      }
    }
    return map;
  }, [geometry.viewRects, layoutState.floatingGroups, popoutWindows]);

  const isActiveGroupLocked = Boolean(
    geometry.groupRects[layoutState.activeGroupId]?.node.locked
  );

  return (
    <div
      data-reddokia-theme={activeTheme.id}
      onClick={() => {
        if (openMenu) setOpenMenu(null);
        if (openOverflowGroupId) setOpenOverflowGroupId(null);
        if (tabContextMenu) setTabContextMenu(null);
      }}
      style={style ? { ...rootCssVars, ...style } : rootCssVars}
      className={`reddokia-root rd-workbench${className ? ` ${className}` : ''}`}
    >
      {/* Workbench top menu and toolbar */}
      {showTopBar && (
        <WorkbenchTopBar
          title={title}
          logoText={logoText}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          viewIds={viewIds}
          views={views}
          openViewMap={allOpenViewMap}
          activeGroupId={layoutState.activeGroupId}
          isActiveGroupLocked={isActiveGroupLocked}
          activeThemeId={activeTheme.id}
          themeList={themeList}
          controller={controller}
          canUndoLayout={canUndoLayout}
          canRedoLayout={canRedoLayout}
          undoLayout={undoLayout}
          redoLayout={redoLayout}
          openViewInDocumentGroup={openViewInDocumentGroup}
          quickSplitGroup={quickSplitGroup}
          toggleMaximizeGroup={toggleMaximizeGroup}
          resetLayout={resetLayout}
          onSelectTheme={themeId =>
            setLayoutState(p => ({ ...p, themeId }))
          }
          onOpenCommandPalette={() => {
            setCommandQuery('');
            setSelectedCommandIdx(0);
            setCommandPaletteOpen(true);
          }}
          localeStrings={localeStrings}
          renderTopBarRight={renderTopBarRight}
        />
      )}

      <div className="rd-workbench__body">
        <WorkbenchEdgeBar
          side="left"
          showEdgeBars={effectiveShowLeftEdgeBar}
          edgeBarsState={layoutState.edgeBars}
          edgeDrawerSlots={layoutState.edgeDrawerSlots}
          edgeGroups={edgeGroups}
          views={views}
          isDraggingTab={Boolean(draggingTabInfo)}
          edgeBucketDomRefs={edgeBucketDomRefs}
          toggleGroupCollapse={toggleGroupCollapse}
          onActivateOrToggleEdgeView={handleActivateOrToggleEdgeView}
          startDockDragSession={startDockDragSession}
        />

        <main
          ref={workbenchContainerRef}
          className="rd-workbench__stage"
        >
          {/* Docked grid groups and slide-over edge drawers */}
          {groupRectList.map(gRect => (
            <GridGroupView
              key={gRect.node.id}
              groupRect={gRect}
              isMaximized={layoutState.maximizedGroupId === gRect.node.id}
              isActiveGroup={layoutState.activeGroupId === gRect.node.id}
              views={views}
              openOverflowGroupId={openOverflowGroupId}
              setOpenOverflowGroupId={setOpenOverflowGroupId}
              renamingViewId={renamingViewId}
              setRenamingViewId={setRenamingViewId}
              onCommitRenameView={renameView}
              onPromotePreviewView={promotePreviewView}
              controller={controller}
              groupDomRefs={groupDomRefs}
              tabListDomRefs={tabListDomRefs}
              onActivateGroup={handleActivateGroup}
              onActivateTab={handleActivateGridTab}
              quickSplitGroup={quickSplitGroup}
              showGroupHeaderActions={showGroupHeaderActions}
              localeStrings={localeStrings}
              toggleMaximizeGroup={toggleMaximizeGroup}
              toggleGroupCollapse={toggleGroupCollapse}
              togglePinView={togglePinView}
              closeViewById={closeViewById}
              openViewInDocumentGroup={openViewInDocumentGroup}
              floatView={floatView}
              startDockDragSession={startDockDragSession}
              handleTabPointerDown={handleTabPointerDown}
              onDrawerResizePointerDown={handleDrawerResizePointerDown}
              setTabContextMenu={setTabContextMenu}
              renderTab={renderTab}
              renderGroupHeaderActions={renderGroupHeaderActions}
              renderEmptyCenter={renderEmptyCenter}
            />
          ))}

          {/* Z-ordered floating window frames */}
          <FloatingWindowLayer
            floatingGroups={layoutState.floatingGroups}
            activeGroupId={layoutState.activeGroupId}
            openOverflowGroupId={openOverflowGroupId}
            setOpenOverflowGroupId={setOpenOverflowGroupId}
            views={views}
            renamingViewId={renamingViewId}
            setRenamingViewId={setRenamingViewId}
            onCommitRenameView={renameView}
            onPromotePreviewView={promotePreviewView}
            controller={controller}
            renderTab={renderTab}
            floatingGroupDomRefs={floatingGroupDomRefs}
            tabListDomRefs={tabListDomRefs}
            localeStrings={localeStrings}
            promoteFloatingWindowFocus={promoteFloatingWindowFocus}
            handleFloatingWindowMoveDown={handleFloatingWindowMoveDown}
            handleFloatingWindowResizeDown={handleFloatingWindowResizeDown}
            handleTabPointerDown={handleTabPointerDown}
            onActivateFloatingTab={handleActivateFloatingTab}
            setTabContextMenu={setTabContextMenu}
            togglePinView={togglePinView}
            closeViewById={closeViewById}
            openViewInDocumentGroup={openViewInDocumentGroup}
            redockFloatingGroup={redockFloatingGroup}
            popoutView={popoutView}
            popoutGroup={popoutGroup}
            toggleFloatingCollapse={toggleFloatingCollapse}
            toggleFloatingMaximize={toggleFloatingMaximize}
          />

          {/* Zero-Unmount persistent view portal layer */}
          <div className="rd-workbench__viewport-layer">
            {mountedViewIds.map(viewId => {
              const popoutEntry = popoutWindows.find(
                pw =>
                  pw.viewId === viewId ||
                  (pw.views && pw.views.includes(viewId))
              );
              const isPoppedOut = Boolean(popoutEntry);
              const isActiveInPopout = Boolean(
                popoutEntry && popoutEntry.viewId === viewId
              );
              const vRect = geometry.viewRects[viewId];
              const isVisible = Boolean(!isPoppedOut && vRect && vRect.visible);
              const popoutDims = popoutDimsMap[viewId];
              const vWidth = isPoppedOut
                ? popoutDims?.width ?? popoutEntry!.width
                : vRect
                  ? vRect.width
                  : 0;
              const vHeight = isPoppedOut
                ? popoutDims?.height ?? Math.max(120, popoutEntry!.height - 40)
                : vRect
                  ? vRect.height
                  : 0;
              const vZIndex = vRect?.floating
                ? 31 + (vRect.zOrder || 1) * 3
                : vRect?.drawer
                  ? 29
                  : 10;
              const isHeaderlessGroup = Boolean(
                vRect &&
                  !vRect.floating &&
                  geometry.groupRects[vRect.groupId]?.node.showHeader === false
              );
              const isMaximizedFloating = Boolean(
                vRect &&
                  vRect.floating &&
                  layoutState.floatingGroups?.some(
                    fg => fg.id === vRect.groupId && fg.maximized
                  )
              );
              const spec = views[viewId];
              const ViewComponent = spec?.component;
              const viewRenderProps = {
                viewId,
                viewSpec: spec,
                params: spec?.params,
                groupId: isPoppedOut
                  ? `popout-${viewId}`
                  : vRect
                    ? vRect.groupId
                    : null,
                isActive: isActiveInPopout || isVisible,
                width: vWidth,
                height: vHeight,
                layoutState,
                geometry,
                controller
              };
              const hostEl = getOrCreateViewHostElement(viewId);
              const isMountComponent = Boolean(
                typeof ViewComponent === 'function' &&
                  ViewComponent.length >= 2 &&
                  !ViewComponent.prototype?.isReactComponent
              );
              const ReactViewComponent = ViewComponent as
                | React.ComponentType<any>
                | undefined;
              const viewNode = isMountComponent ? (
                <ViewMountHost
                  mountFn={ViewComponent as RedDokiaViewMountHandler<any>}
                  renderProps={viewRenderProps}
                />
              ) : ReactViewComponent ? (
                <ReactViewComponent {...viewRenderProps} />
              ) : spec?.render ? (
                <ViewRenderHost
                  renderFn={spec.render}
                  renderProps={viewRenderProps}
                />
              ) : spec?.mount ? (
                <ViewMountHost
                  mountFn={spec.mount}
                  renderProps={viewRenderProps}
                />
              ) : renderView ? (
                <ViewRenderHost
                  renderFn={renderView}
                  renderProps={viewRenderProps}
                />
              ) : null;

              return (
                <div
                  key={viewId}
                  id={`reddokia-panel-${viewId}`}
                  role="tabpanel"
                  aria-labelledby={`reddokia-tab-${viewId}`}
                  aria-hidden={!isVisible}
                  data-reddokia-headerless={isHeaderlessGroup ? 'true' : undefined}
                  data-reddokia-maximized={isMaximizedFloating ? 'true' : undefined}
                  onPointerDown={() => {
                    if (vRect?.floating && vRect.groupId) {
                      promoteFloatingWindowFocus(vRect.groupId);
                    } else if (vRect?.groupId) {
                      handleActivateGroup(vRect.groupId);
                    }
                  }}
                  ref={el => {
                    viewDomRefs.current[viewId] = el;
                    if (
                      el &&
                      hostEl &&
                      !isActiveInPopout &&
                      hostEl.parentNode !== el
                    ) {
                      el.appendChild(hostEl);
                    }
                  }}
                  style={{
                    position: 'absolute',
                    top: vRect ? vRect.top : 0,
                    left: vRect ? vRect.left : 0,
                    width: isPoppedOut ? 0 : vWidth,
                    height: isPoppedOut ? 0 : vHeight,
                    zIndex: vZIndex,
                    visibility: isVisible ? 'visible' : 'hidden',
                    pointerEvents: isVisible ? 'auto' : 'none'
                  }}
                  className="rd-workbench__view-frame"
                >
                  {hostEl ? createPortal(viewNode, hostEl, viewId) : viewNode}
                </div>
              );
            })}
          </div>

          {/* Interactive split sashes, 2D intersections, and drag-docking overlays */}
          <SashLayer
            sashes={geometry.sashes}
            intersections={geometry.intersections}
            sashDomRefs={sashDomRefs}
            cornerSashDomRefs={cornerSashDomRefs}
            localeStrings={localeStrings}
            onSashPointerDown={handleSashPointerDown}
            onSashKeyDown={handleSashKeyDown}
            onEqualizeSplit={equalizeSplit}
            onCornerSashPointerDown={handleCornerSashPointerDown}
            onEqualizeCorner={corner => {
              setLayoutState(prev => {
                const next1 = equalizeSplitChildrenInTree(
                  prev.rootGrid,
                  corner.horizSash.splitId
                );
                const next2 = equalizeSplitChildrenInTree(
                  next1,
                  corner.vertSash.splitId
                );
                return { ...prev, rootGrid: next2 };
              });
            }}
          />

          <div
            ref={dropPreviewDomRef}
            style={{ display: 'none', position: 'absolute' }}
            className="rd-drop-preview"
          >
            <span
              ref={dropPreviewLabelDomRef}
              className="rd-drop-preview__label"
            />
          </div>

          <DockCompassOverlay
            compassClusterDomRef={compassClusterDomRef}
            compassRootDomRef={compassRootDomRef}
            tabInsertPinDomRef={tabInsertPinDomRef}
          />
        </main>

        <WorkbenchEdgeBar
          side="right"
          showEdgeBars={effectiveShowRightEdgeBar}
          edgeBarsState={layoutState.edgeBars}
          edgeDrawerSlots={layoutState.edgeDrawerSlots}
          edgeGroups={edgeGroups}
          views={views}
          isDraggingTab={Boolean(draggingTabInfo)}
          edgeBucketDomRefs={edgeBucketDomRefs}
          toggleGroupCollapse={toggleGroupCollapse}
          onActivateOrToggleEdgeView={handleActivateOrToggleEdgeView}
          startDockDragSession={startDockDragSession}
        />
      </div>

      {showStatusBar && layoutState.statusBarVisible && (
        <WorkbenchStatusBar
          showEdgeBars={showEdgeBars}
          bottomBarEnabled={layoutState.edgeBars.bottom}
          edgeDrawerSlots={layoutState.edgeDrawerSlots}
          edgeGroups={edgeGroups}
          edgeBucketDomRefs={edgeBucketDomRefs}
          views={views}
          localeStrings={localeStrings}
          popoutWindows={popoutWindows}
          isDraggingTab={Boolean(draggingTabInfo)}
          activeGroupId={layoutState.activeGroupId}
          activeViewTitle={activeViewTitle}
          visibleGroupCount={visibleGroupCount}
          activeTheme={activeTheme}
          containerSize={containerSize}
          controller={controller}
          toggleEdgeSlot={toggleEdgeSlot}
          onActivateOrToggleEdgeView={handleActivateOrToggleEdgeView}
          onDockBackPopoutView={vId => dockBackPopoutView(vId)}
          startDockDragSession={startDockDragSession}
          renderStatusBarRight={renderStatusBarRight}
        />
      )}

      {tabContextMenu && (
        <TabContextMenu
          menu={tabContextMenu}
          views={views}
          controller={controller}
          onCloseMenu={() => setTabContextMenu(null)}
          togglePinView={togglePinView}
          closeViewById={closeViewById}
          closeOtherViewsInGroup={closeOtherViewsInGroup}
          closeViewsToRightInGroup={closeViewsToRightInGroup}
          closeSavedViewsInGroup={closeSavedViewsInGroup}
          closeAllViewsInGroup={closeAllViewsInGroup}
          localeStrings={localeStrings}
          quickSplitGroup={quickSplitGroup}
          toggleMaximizeGroup={toggleMaximizeGroup}
          onStartRenameView={vId => setRenamingViewId(vId)}
          onPromotePreviewView={promotePreviewView}
          isFloatingGroup={Boolean(
            layoutState.floatingGroups?.some(
              fg => fg.id === tabContextMenu.groupId
            )
          )}
          isGroupLocked={Boolean(
            geometry.groupRects[tabContextMenu.groupId]?.node.locked
          )}
          groupEdgeSlot={
            geometry.groupRects[tabContextMenu.groupId]?.node.edgeSlot
          }
          groupTabCount={
            layoutState.floatingGroups?.find(
              fg => fg.id === tabContextMenu.groupId
            )?.views.length ??
            geometry.groupRects[tabContextMenu.groupId]?.node.views.length ??
            1
          }
          groupViews={
            layoutState.floatingGroups?.find(
              fg => fg.id === tabContextMenu.groupId
            )?.views ??
            geometry.groupRects[tabContextMenu.groupId]?.node.views
          }
          getTabContextMenuItems={getTabContextMenuItems}
        />
      )}

      <div
        ref={dragGhostDomRef}
        style={{ display: 'none', position: 'fixed', top: 0, left: 0 }}
        className="rd-drag-ghost"
      >
        <ViewIcon
          name={draggingTabInfo ? views[draggingTabInfo.viewId]?.icon : undefined}
          className="rd-icon-sm rd-icon-teal"
        />
        <span>
          {draggingTabInfo
            ? draggingTabInfo.isGroupDrag
              ? `Group · ${views[draggingTabInfo.viewId]?.title || draggingTabInfo.sourceGroupId}`
              : views[draggingTabInfo.viewId]?.title || draggingTabInfo.viewId
            : ''}
        </span>
      </div>

      {commandPaletteOpen && (
        <CommandPaletteModal
          query={commandQuery}
          setQuery={setCommandQuery}
          selectedIdx={selectedCommandIdx}
          setSelectedIdx={setSelectedCommandIdx}
          filteredCommands={filteredCommands}
          localeStrings={localeStrings}
          onClose={() => setCommandPaletteOpen(false)}
        />
      )}

      {/* Multi-monitor OS browser pop-out window portals */}
      {popoutWindows.map(pw => {
        const spec = views[pw.viewId];
        const popoutKey =
          pw.id ||
          (pw.views && pw.views.length > 0 ? pw.views[0] : pw.viewId);
        return (
          <PopoutWindowPortal
            key={popoutKey}
            popout={pw}
            title={spec?.title || pw.viewId}
            icon={spec?.icon}
            views={views}
            activeTheme={activeTheme}
            rootCssVars={rootCssVars}
            localeStrings={localeStrings}
            viewHostEl={getOrCreateViewHostElement(pw.viewId)}
            fallbackFrameEl={viewDomRefs.current[pw.viewId]}
            onActivateTab={handleActivatePopoutTab}
            onDockBack={vId => dockBackPopoutView(vId)}
            onDockBackSingleTab={vId => dockBackPopoutView(vId, undefined, true)}
            onPopoutResize={(vId, w, h) => {
              setPopoutDimsMap(prev => {
                const cur = prev[vId];
                if (cur && cur.width === w && cur.height === h) return prev;
                return { ...prev, [vId]: { width: w, height: h } };
              });
              emitSingleViewResize(vId, `popout-${vId}`, 0, 0, w, h);
            }}
          />
        );
      })}

      {toastMsg && (
        <div className="rd-toast">
          <Check className="rd-icon-sm" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
});

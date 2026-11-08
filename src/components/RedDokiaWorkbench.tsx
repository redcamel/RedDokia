import React, {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState
} from 'react';
import { Check } from 'lucide-react';
import type {
  DockZone,
  EdgeSlot,
  LayoutNode,
  LayoutOrientation,
  Rect,
  RedDokiaCommandItem,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaOpenViewOptions,
  RedDokiaPopoutWindow,
  RedDokiaResizeEvent,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSpec,
  RedDokiaWorkbenchProps,
  SolvedGeometry,
  SplitNode
} from '../types';
import { DEFAULT_THEME_ID, REDDOKIA_THEMES } from '../themes';
import {
  cloneLayoutTree,
  closeOtherViewsInGroupInTree,
  closeViewByIdInTree,
  compileLayoutSchema,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  equalizeSplitChildrenInTree,
  openViewInDocumentGroupInTree,
  scanEdgeGroups,
  swapGroupsInTree,
  toggleEdgeSlotInTree,
  toggleNodeCollapseInTree
} from '../core/treeOps';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
  pruneClosedDynamicViews
} from '../core/snapshotSerializer';
import { solveLayoutGeometry } from '../core/geometrySolver';
import { useWorkbenchShortcuts } from '../hooks/useWorkbenchShortcuts';
import { useSashResizeHandlers } from '../hooks/useSashResizeHandlers';
import { useFloatingWindowHandlers } from '../hooks/useFloatingWindowHandlers';
import { useDockDragSession } from '../hooks/useDockDragSession';
import { ViewIcon } from './ViewIcon';
import { WorkbenchTopBar } from './WorkbenchTopBar';
import { WorkbenchEdgeBar } from './WorkbenchEdgeBar';
import { WorkbenchStatusBar } from './WorkbenchStatusBar';
import { TabContextMenu, type TabContextMenuState } from './TabContextMenu';
import { CommandPaletteModal } from './CommandPaletteModal';
import { GridGroupView } from './GridGroupView';
import { FloatingWindowLayer } from './FloatingWindowLayer';
import { PopoutWindowPortal } from './PopoutWindowPortal';

export const RedDokiaWorkbench = forwardRef<
  RedDokiaController,
  RedDokiaWorkbenchProps
>(function RedDokiaWorkbench(
  {
    views: viewsInput,
    defaultLayout,
    onReady,
    renderView,
    renderEmptyCenter,
    renderGroupHeaderActions,
    renderTopBarRight,
    topBarCenterSlot,
    renderStatusBarRight,
    statusBarRightSlot,
    getTabContextMenuItems,
    getExtraTabContextMenuItems,
    onBeforeCloseView,
    themes = REDDOKIA_THEMES,
    customTheme,
    defaultThemeId = DEFAULT_THEME_ID,
    defaultActiveGroupId = 'group-editor-1',
    title = 'RedDokia Workbench',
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
    onViewResize
  },
  ref
) {
  const effectiveGetTabContextMenuItems =
    getTabContextMenuItems || getExtraTabContextMenuItems;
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

  const dynamicComponentMapRef = useRef<
    Record<string, React.ComponentType<any> | undefined>
  >({});
  const dynamicRenderMapRef = useRef<
    Record<string, ((props: any) => React.ReactNode) | undefined>
  >({});
  const workbenchContainerRef = useRef<HTMLElement | null>(null);
  const groupDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const floatingGroupDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const tabListDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const viewDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const sashDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const cornerSashDomRefs = useRef<Record<string, HTMLElement | null>>({});
  const dropPreviewDomRef = useRef<HTMLDivElement | null>(null);
  const dropPreviewLabelDomRef = useRef<HTMLSpanElement | null>(null);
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
    delete viewDomRefs.current[vId];
    delete prevViewDimsRef.current[vId];
  }, []);

  const hasDirectDynamicComponent = useCallback(
    (vId: string) =>
      Boolean(
        dynamicComponentMapRef.current[vId] || dynamicRenderMapRef.current[vId]
      ),
    []
  );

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
        cleanupViewRefs
      ),
    [baseViews, cleanupViewRefs]
  );

  const [layoutState, setLayoutState] = useState<RedDokiaLayoutState>(() => {
    const targetVersion = String(storageVersion);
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
            defaultActiveGroupId,
            hasDirectDynamicComponent,
            onCleanupViewId: cleanupViewRefs
          });
          if (restored) return restored;
        }
      } catch {
        // Ignore invalid stored state
      }
    }
    return {
      version: targetVersion,
      wsTheme: defaultThemeId,
      edgeBars: { left: true, right: true, bottom: true },
      statusBarVisible: showStatusBar,
      activeGroupId: defaultActiveGroupId,
      maximizedGroupId: null,
      rootGrid: fallbackTreeFactory(),
      floatingGroups: undefined,
      runtimeViews: undefined
    };
  });

  // SPEC 20: 멀티 모니터 네이티브 팝아웃 창 상태
  const [popoutWindows, setPopoutWindows] = useState<RedDokiaPopoutWindow[]>([]);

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

      if (base) {
        merged[viewId] = {
          ...base,
          ...patch,
          params:
            patch.params !== undefined
              ? { ...(base.params || {}), ...patch.params }
              : base.params,
          component: directComp || base.component || template?.component,
          render: directRender || base.render || template?.render
        };
      } else {
        merged[viewId] = {
          id: viewId,
          templateId: patch.templateId,
          title: patch.title || template?.title || viewId,
          icon: patch.icon !== undefined ? patch.icon : template?.icon,
          defaultRole: patch.defaultRole || template?.defaultRole || 'document',
          badge: patch.badge !== undefined ? patch.badge : template?.badge,
          closable: patch.closable !== undefined ? patch.closable : true,
          dirty: patch.dirty,
          pinned: patch.pinned,
          params:
            patch.params !== undefined
              ? { ...(template?.params || {}), ...patch.params }
              : template?.params,
          component: directComp || template?.component,
          render: directRender || template?.render
        };
      }
    }
    return merged;
  }, [baseViews, layoutState.runtimeViews]);

  const baseActiveTheme =
    themes[layoutState.wsTheme] ||
    themes[defaultThemeId] ||
    REDDOKIA_THEMES[DEFAULT_THEME_ID];

  const activeTheme = useMemo(() => {
    if (!customTheme) return baseActiveTheme;
    return {
      ...baseActiveTheme,
      ...customTheme,
      accent: customTheme.accent || customTheme.accentColor || baseActiveTheme.accent,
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

  useEffect(() => {
    if (storageKey && typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(storageKey, JSON.stringify(layoutState));
      } catch {
        // Ignore storage quota errors
      }
    }
    if (onLayoutChange) {
      onLayoutChange(layoutState);
    }
  }, [layoutState, storageKey, onLayoutChange]);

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
        layoutState.floatingGroups
      ),
    [
      layoutState.rootGrid,
      containerSize,
      layoutState.maximizedGroupId,
      activeTheme.islandGap,
      layoutState.floatingGroups
    ]
  );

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
    }
  }, [layoutState.rootGrid, layoutState.activeGroupId, geometry.groupRects]);

  const toggleGroupCollapse = useCallback((targetId: string) => {
    setLayoutState(prev => ({
      ...prev,
      maximizedGroupId:
        prev.maximizedGroupId === targetId ? null : prev.maximizedGroupId,
      rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
    }));
  }, []);

  const toggleEdgeSlot = useCallback((slot: EdgeSlot) => {
    setLayoutState(prev => ({
      ...prev,
      maximizedGroupId: null,
      rootGrid: toggleEdgeSlotInTree(prev.rootGrid, slot)
    }));
  }, []);

  const toggleMaximizeGroup = useCallback((groupId?: string) => {
    setLayoutState(prev => {
      const targetId = groupId || prev.activeGroupId;
      if (!targetId) return prev;
      return {
        ...prev,
        activeGroupId: targetId,
        maximizedGroupId: prev.maximizedGroupId === targetId ? null : targetId
      };
    });
  }, []);

  const removeViewFromFloatingList = useCallback(
    (
      floatingList: RedDokiaFloatingGroup[] | undefined,
      viewId: string
    ): RedDokiaFloatingGroup[] | undefined => {
      if (!floatingList || floatingList.length === 0) return undefined;
      const next: RedDokiaFloatingGroup[] = [];
      for (let i = 0; i < floatingList.length; i++) {
        const fg = floatingList[i];
        if (!fg.views.includes(viewId)) {
          next.push(fg);
          continue;
        }
        const filtered = fg.views.filter(v => v !== viewId);
        if (filtered.length > 0) {
          next.push({
            ...fg,
            views: filtered,
            activeViewId:
              fg.activeViewId === viewId ? filtered[0] : fg.activeViewId
          });
        }
      }
      return next.length > 0 ? next : undefined;
    },
    []
  );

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

      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));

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
          options.params !== undefined ||
          !baseViews[viewId]);

      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const res = openViewInDocumentGroupInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory,
          preferredGroupId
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
    [baseViews, fallbackTreeFactory, removeViewFromFloatingList]
  );

  const updateViewMetadata = useCallback(
    (viewId: string, patch: RedDokiaViewMetadataPatch) => {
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
    []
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
            pinned: nextPinned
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
    [views]
  );

  const setViewDirty = useCallback(
    (viewId: string, dirty: boolean) => {
      updateViewMetadata(viewId, { dirty });
    },
    [updateViewMetadata]
  );

  const performCloseViewById = useCallback(
    (viewId: string) => {
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory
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
    [fallbackTreeFactory, pruneDynamic, removeViewFromFloatingList]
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
    [fallbackTreeFactory, protectedViewIds, pruneDynamic]
  );

  const floatView = useCallback(
    (viewId: string, rect?: Partial<Rect> & { x?: number; y?: number }) => {
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
      setLayoutState(prev => {
        const cleanedFloating =
          removeViewFromFloatingList(prev.floatingGroups, viewId) || [];
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory
        );
        let maxZ = 0;
        for (let i = 0; i < cleanedFloating.length; i++) {
          if (cleanedFloating[i].zOrder > maxZ) {
            maxZ = cleanedFloating[i].zOrder;
          }
        }
        const w = Math.max(
          260,
          rect?.width || Math.round(containerSize.width * 0.42)
        );
        const h = Math.max(
          200,
          rect?.height || Math.round(containerSize.height * 0.46)
        );
        const offsetStep = (cleanedFloating.length % 5) * 26;
        const top =
          rect?.top ??
          rect?.y ??
          Math.max(24, Math.round((containerSize.height - h) * 0.25) + offsetStep);
        const left =
          rect?.left ??
          rect?.x ??
          Math.max(24, Math.round((containerSize.width - w) * 0.5) + offsetStep);

        const newFg: RedDokiaFloatingGroup = {
          id: `float-${Date.now().toString(36).slice(-4)}`,
          top,
          left,
          width: w,
          height: h,
          views: [viewId],
          activeViewId: viewId,
          zOrder: maxZ + 1
        };

        return {
          ...prev,
          maximizedGroupId: null,
          rootGrid: nextRoot,
          floatingGroups: [...cleanedFloating, newFg]
        };
      });
      showToast(
        `'${views[viewId]?.title || viewId}' 탭이 Zero-Unmount 플로팅 창으로 분리되었습니다.`
      );
    },
    [
      containerSize,
      fallbackTreeFactory,
      removeViewFromFloatingList,
      showToast,
      views
    ]
  );

  // SPEC 20: 멀티 모니터 브라우저 팝아웃 윈도우 분리
  const popoutView = useCallback(
    (viewId: string, rect?: Partial<Rect>) => {
      const w = Math.max(360, rect?.width || 680);
      const h = Math.max(260, rect?.height || 500);
      setLayoutState(prev => {
        const nextFloating = removeViewFromFloatingList(
          prev.floatingGroups,
          viewId
        );
        const nextRoot = closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          fallbackTreeFactory
        );
        return {
          ...prev,
          maximizedGroupId: null,
          rootGrid: nextRoot,
          floatingGroups: nextFloating
        };
      });
      setPopoutWindows(prev => {
        const filtered = prev.filter(p => p.viewId !== viewId);
        return [...filtered, { viewId, width: w, height: h }];
      });
      showToast(
        `'${views[viewId]?.title || viewId}' 탭이 별도 OS 브라우저 팝아웃 창으로 분리되었습니다.`
      );
    },
    [fallbackTreeFactory, removeViewFromFloatingList, showToast, views]
  );

  const dockViewToTarget = useCallback(
    (viewId: string, targetGroupId: string, zone: DockZone) => {
      const defaultRole = views[viewId]?.defaultRole || 'any';
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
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
    [views, fallbackTreeFactory, removeViewFromFloatingList]
  );

  const dockViewToEdge = useCallback(
    (viewId: string, slot: EdgeSlot) => {
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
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
    [fallbackTreeFactory, removeViewFromFloatingList]
  );

  const dockViewToRootEdge = useCallback(
    (viewId: string, zone: Exclude<DockZone, 'center'>) => {
      const defaultRole = views[viewId]?.defaultRole || 'any';
      setPopoutWindows(prev => prev.filter(p => p.viewId !== viewId));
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
    [views, fallbackTreeFactory, removeViewFromFloatingList]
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
    []
  );

  const equalizeSplit = useCallback((splitId: string) => {
    setLayoutState(prev => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId)
    }));
  }, []);

  const resetLayout = useCallback(() => {
    dynamicComponentMapRef.current = {};
    dynamicRenderMapRef.current = {};
    setPopoutWindows([]);
    setLayoutState(prev => ({
      ...prev,
      activeGroupId: defaultActiveGroupId,
      maximizedGroupId: null,
      rootGrid: fallbackTreeFactory(),
      floatingGroups: undefined,
      runtimeViews: undefined
    }));
    showToast('레이아웃이 기본 상태로 초기화되었습니다.');
  }, [defaultActiveGroupId, fallbackTreeFactory, showToast]);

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
          params: spec.params,
          component: spec.component,
          render: spec.render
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
          params: spec.params
        });
      }
    },
    [openViewInDocumentGroup, updateViewMetadata]
  );

  const toggleLeftColumn = useCallback(() => {
    setLayoutState(prev => {
      const scanned = scanEdgeGroups(prev.rootGrid);
      const targetId = scanned.leftCol?.id || scanned.leftTop?.id || scanned.leftBottom?.id;
      if (!targetId) return prev;
      return {
        ...prev,
        maximizedGroupId: null,
        rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
      };
    });
  }, []);

  const toggleRightColumn = useCallback(() => {
    setLayoutState(prev => {
      const scanned = scanEdgeGroups(prev.rootGrid);
      const targetId = scanned.rightCol?.id || scanned.rightTop?.id || scanned.rightBottom?.id;
      if (!targetId) return prev;
      return {
        ...prev,
        maximizedGroupId: null,
        rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetId)
      };
    });
  }, []);

  const quickSplitGroup = useCallback(
    (
      groupId: string,
      direction: LayoutOrientation,
      explicitViewId?: string
    ) => {
      const group = geometry.groupRects[groupId]?.node;
      if (!group) return;
      let viewToMove = explicitViewId;
      if (!viewToMove) {
        const allMountedViews = new Set<string>();
        for (const gId in geometry.groupRects) {
          const gViews = geometry.groupRects[gId].node.views;
          for (let i = 0; i < gViews.length; i++) {
            allMountedViews.add(gViews[i]);
          }
        }
        const allViewIds = Object.keys(views);
        const unmountedViewId = allViewIds.find(v => !allMountedViews.has(v));
        viewToMove =
          group.views.length > 1
            ? group.views[group.views.length - 1]
            : unmountedViewId;
      }
      if (!viewToMove) {
        showToast('분할할 추가 탭이 없습니다.');
        return;
      }
      dockViewToTarget(
        viewToMove,
        groupId,
        direction === 'horizontal' ? 'right' : 'bottom'
      );
    },
    [geometry, views, dockViewToTarget, showToast]
  );

  const controller = useMemo<RedDokiaController>(
    () => ({
      openView: (
        viewId: string,
        targetGroupOrOptions?: string | RedDokiaOpenViewOptions
      ) => openViewInDocumentGroup(viewId, targetGroupOrOptions),
      updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) =>
        updateViewMetadata(viewId, patch),
      updateViewMetadata: (viewId: string, patch: RedDokiaViewMetadataPatch) =>
        updateViewMetadata(viewId, patch),
      registerView: (spec, options) => registerView(spec, options),
      togglePinView: (viewId: string) => togglePinView(viewId),
      setViewDirty: (viewId: string, dirty: boolean) =>
        setViewDirty(viewId, dirty),
      closeView: (viewId: string) => closeViewById(viewId),
      activateView: (viewId: string) => openViewInDocumentGroup(viewId),
      splitGroup: (groupId: string, direction: LayoutOrientation) =>
        quickSplitGroup(groupId, direction),
      dockViewToGroup: (
        viewId: string,
        targetGroupId: string,
        zone: DockZone
      ) => dockViewToTarget(viewId, targetGroupId, zone),
      dockViewToTarget: (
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
      floatView: (viewId: string, rect?: Partial<Rect> & { x?: number; y?: number }) =>
        floatView(viewId, rect),
      popoutView: (viewId: string, rect?: Partial<Rect>) =>
        popoutView(viewId, rect),
      swapGroups: (sourceGroupId: string, targetGroupId: string) =>
        swapGroups(sourceGroupId, targetGroupId),
      toggleGroupCollapse: (groupId: string) => toggleGroupCollapse(groupId),
      toggleEdgeSlot: (slot: EdgeSlot) => toggleEdgeSlot(slot),
      toggleLeftColumn: () => toggleLeftColumn(),
      toggleRightColumn: () => toggleRightColumn(),
      toggleMaximizeGroup: (groupId?: string) => toggleMaximizeGroup(groupId),
      equalizeSplit: (splitId: string) => equalizeSplit(splitId),
      resetLayout: () => resetLayout(),
      setTheme: (themeId: string) =>
        setLayoutState(p => ({ ...p, wsTheme: themeId })),
      openCommandPalette: () => {
        setCommandQuery('');
        setSelectedCommandIdx(0);
        setCommandPaletteOpen(true);
      },
      exportLayoutJson: () =>
        createSerializedSnapshotJson(
          liveStateRef.current,
          String(storageVersion)
        ),
      importLayoutJson: (json: string) => {
        const restored = parseAndReconcileSnapshot(json, {
          storageVersion: String(storageVersion),
          requireVersionMatch: false,
          baseViews,
          fallbackTreeFactory,
          defaultThemeId,
          showStatusBar,
          defaultActiveGroupId,
          existingState: liveStateRef.current,
          hasDirectDynamicComponent,
          onCleanupViewId: cleanupViewRefs
        });
        if (!restored) return false;
        setLayoutState(restored);
        return true;
      },
      getLayoutState: () => liveStateRef.current
    }),
    [
      openViewInDocumentGroup,
      updateViewMetadata,
      registerView,
      togglePinView,
      setViewDirty,
      closeViewById,
      quickSplitGroup,
      dockViewToTarget,
      dockViewToRootEdge,
      dockViewToEdge,
      floatView,
      popoutView,
      swapGroups,
      toggleGroupCollapse,
      toggleEdgeSlot,
      toggleLeftColumn,
      toggleRightColumn,
      toggleMaximizeGroup,
      equalizeSplit,
      resetLayout,
      storageVersion,
      baseViews,
      fallbackTreeFactory,
      defaultThemeId,
      showStatusBar,
      defaultActiveGroupId,
      hasDirectDynamicComponent,
      cleanupViewRefs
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
    setCommandPaletteOpen(false);
  }, []);

  useWorkbenchShortcuts({
    enableShortcuts,
    groupRects: geometry.groupRects,
    activeGroupId: layoutState.activeGroupId,
    toggleEdgeSlot,
    toggleMaximizeGroup,
    openViewInDocumentGroup,
    closeViewById,
    floatView,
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
    dragGhostDomRef,
    setDraggingTabInfo,
    setLayoutState,
    fallbackTreeFactory,
    removeViewFromFloatingList,
    dockViewToEdge,
    dockViewToRootEdge,
    dockViewToTarget,
    closeViewById,
    showToast
  });

  const edgeGroups = useMemo(
    () => scanEdgeGroups(layoutState.rootGrid),
    [layoutState.rootGrid]
  );

  const viewIds = useMemo(() => Object.keys(views), [views]);

  // SPEC 12: Lazy Mount + 100% Keep-Alive & 닫힌 뷰 메모리 회수 (openSet ∩ activatedViewsRef)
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
      popoutSet.add(popoutWindows[i].viewId);
    }

    for (const trackedId of activeSet) {
      if (!openSet.has(trackedId) && !popoutSet.has(trackedId)) {
        activeSet.delete(trackedId);
        delete viewDomRefs.current[trackedId];
        delete prevViewDimsRef.current[trackedId];
      }
    }

    const result: string[] = [];
    for (let i = 0; i < viewIds.length; i++) {
      const vId = viewIds[i];
      if (openSet.has(vId) && activeSet.has(vId)) {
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

  const groupRectList = useMemo(
    () => Object.values(geometry.groupRects),
    [geometry.groupRects]
  );
  const themeList = useMemo(() => Object.values(themes), [themes]);

  const allCommands = useMemo<RedDokiaCommandItem[]>(() => {
    const list: RedDokiaCommandItem[] = [];
    for (let i = 0; i < viewIds.length; i++) {
      const vId = viewIds[i];
      const v = views[vId];
      list.push({
        id: `open-view-${vId}`,
        label: `뷰 열기: ${v?.title || vId}`,
        category: 'View',
        icon: v?.icon,
        action: () => openViewInDocumentGroup(vId)
      });
    }
    list.push(
      {
        id: 'cmd-split-right',
        label: '현재 그룹 우측 분할 (Split Right)',
        category: 'Layout',
        action: () => quickSplitGroup(layoutState.activeGroupId, 'horizontal')
      },
      {
        id: 'cmd-split-down',
        label: '현재 그룹 하단 분할 (Split Down)',
        category: 'Layout',
        action: () => quickSplitGroup(layoutState.activeGroupId, 'vertical')
      },
      {
        id: 'cmd-maximize-group',
        label: layoutState.maximizedGroupId
          ? '최대화 해제 (Restore Group Size)'
          : '현재 그룹 최대화 / Zen 모드 (Maximize Group)',
        category: 'Layout',
        shortcut: 'Shift+Esc',
        action: () => toggleMaximizeGroup()
      },
      {
        id: 'cmd-toggle-left',
        label: '좌측 사이드바 토글 (Toggle Left Sidebar)',
        category: 'Panel',
        shortcut: 'Ctrl+B',
        action: () => toggleEdgeSlot('left-top')
      },
      {
        id: 'cmd-toggle-bottom',
        label: '하단 패널 토글 (Toggle Bottom Panel)',
        category: 'Panel',
        shortcut: 'Ctrl+J',
        action: () => toggleEdgeSlot('bottom')
      },
      {
        id: 'cmd-toggle-right',
        label: '우측 사이드바 토글 (Toggle Right Sidebar)',
        category: 'Panel',
        action: () => toggleEdgeSlot('right-top')
      },
      {
        id: 'cmd-reset-layout',
        label: '기본 레이아웃으로 초기화 (Reset Layout)',
        category: 'Layout',
        action: () => resetLayout()
      }
    );

    for (let i = 0; i < themeList.length; i++) {
      const t = themeList[i];
      list.push({
        id: `cmd-theme-${t.id}`,
        label: `테마 변경: ${t.label}`,
        category: 'Theme',
        action: () => setLayoutState(p => ({ ...p, wsTheme: t.id }))
      });
    }

    if (presets) {
      for (let i = 0; i < presets.length; i++) {
        const preset = presets[i];
        list.push({
          id: `cmd-preset-${preset.id}`,
          label: `프리셋 적용: ${preset.label}`,
          category: 'Preset',
          action: () => {
            const targetSchema =
              preset.layout ||
              (preset.createLayout ? preset.createLayout() : defaultLayout);
            setLayoutState(p => ({
              ...p,
              maximizedGroupId: null,
              rootGrid: compileLayoutSchema(targetSchema)
            }));
            showToast(`'${preset.label}' 레이아웃 프리셋이 적용되었습니다.`);
          }
        });
      }
    }

    if (externalCommands) {
      for (let i = 0; i < externalCommands.length; i++) {
        list.push(externalCommands[i]);
      }
    }
    return list;
  }, [
    viewIds,
    views,
    openViewInDocumentGroup,
    quickSplitGroup,
    layoutState.activeGroupId,
    layoutState.maximizedGroupId,
    toggleMaximizeGroup,
    toggleEdgeSlot,
    resetLayout,
    themeList,
    presets,
    defaultLayout,
    externalCommands,
    showToast
  ]);

  const filteredCommands = useMemo(() => {
    const q = commandQuery.trim().toLowerCase();
    if (!q) return allCommands;
    return allCommands.filter(
      c =>
        c.label.toLowerCase().includes(q) ||
        (c.category && c.category.toLowerCase().includes(q))
    );
  }, [allCommands, commandQuery]);

  const activeViewTitle =
    views[
      geometry.groupRects[layoutState.activeGroupId]?.node?.activeViewId || ''
    ]?.title || layoutState.activeGroupId;

  const visibleGroupCount = groupRectList.filter(g => !g.collapsed).length;

  const handleActivateGroup = useCallback((groupId: string) => {
    setLayoutState(p => ({ ...p, activeGroupId: groupId }));
  }, []);

  const handleActivateGridTab = useCallback(
    (groupId: string, viewId: string) => {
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
    []
  );

  const handleActivateFloatingTab = useCallback(
    (floatingId: string, viewId: string) => {
      setLayoutState(prev => ({
        ...prev,
        activeGroupId: floatingId,
        floatingGroups: prev.floatingGroups?.map(item =>
          item.id === floatingId ? { ...item, activeViewId: viewId } : item
        )
      }));
    },
    []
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
    if (activeTheme.tabInactiveBg)
      vars['--rd-tab-inactive-bg'] = activeTheme.tabInactiveBg;
    if (activeTheme.islandRadius)
      vars['--rd-island-radius'] = activeTheme.islandRadius;
    return vars as React.CSSProperties;
  }, [activeTheme]);

  return (
    <div
      data-reddokia-theme={activeTheme.id}
      onClick={() => {
        if (openMenu) setOpenMenu(null);
        if (openOverflowGroupId) setOpenOverflowGroupId(null);
        if (tabContextMenu) setTabContextMenu(null);
      }}
      style={rootCssVars}
      className="reddokia-root w-full h-full flex-1 min-h-0 flex flex-col overflow-hidden select-none font-sans"
    >
      {showTopBar && (
        <WorkbenchTopBar
          title={title}
          logoText={logoText}
          openMenu={openMenu}
          setOpenMenu={setOpenMenu}
          viewIds={viewIds}
          views={views}
          activeGroupId={layoutState.activeGroupId}
          activeTheme={activeTheme}
          wsTheme={layoutState.wsTheme}
          themeList={themeList}
          controller={controller}
          openViewInDocumentGroup={openViewInDocumentGroup}
          quickSplitGroup={quickSplitGroup}
          toggleMaximizeGroup={toggleMaximizeGroup}
          resetLayout={resetLayout}
          onSelectTheme={themeId =>
            setLayoutState(p => ({ ...p, wsTheme: themeId }))
          }
          onOpenCommandPalette={() => {
            setCommandQuery('');
            setSelectedCommandIdx(0);
            setCommandPaletteOpen(true);
          }}
          renderTopBarRight={
            renderTopBarRight ||
            (topBarCenterSlot ? () => topBarCenterSlot : undefined)
          }
        />
      )}

      <div className="flex-1 flex min-h-0 relative overflow-hidden">
        <WorkbenchEdgeBar
          side="left"
          showEdgeBars={effectiveShowLeftEdgeBar}
          edgeBarsState={layoutState.edgeBars}
          edgeGroups={edgeGroups}
          views={views}
          isDraggingTab={Boolean(draggingTabInfo)}
          edgeBucketDomRefs={edgeBucketDomRefs}
          toggleGroupCollapse={toggleGroupCollapse}
        />

        <main
          ref={workbenchContainerRef}
          className="reddokia-stage flex-1 relative overflow-hidden"
        >
          {groupRectList.map(gRect => (
            <GridGroupView
              key={gRect.node.id}
              groupRect={gRect}
              isMaximized={layoutState.maximizedGroupId === gRect.node.id}
              views={views}
              activeTheme={activeTheme}
              openOverflowGroupId={openOverflowGroupId}
              setOpenOverflowGroupId={setOpenOverflowGroupId}
              controller={controller}
              groupDomRefs={groupDomRefs}
              tabListDomRefs={tabListDomRefs}
              onActivateGroup={handleActivateGroup}
              onActivateTab={handleActivateGridTab}
              toggleMaximizeGroup={toggleMaximizeGroup}
              toggleGroupCollapse={toggleGroupCollapse}
              togglePinView={togglePinView}
              closeViewById={closeViewById}
              openViewInDocumentGroup={openViewInDocumentGroup}
              startDockDragSession={startDockDragSession}
              handleTabPointerDown={handleTabPointerDown}
              setTabContextMenu={setTabContextMenu}
              renderGroupHeaderActions={renderGroupHeaderActions}
              renderEmptyCenter={renderEmptyCenter}
            />
          ))}

          {/* SPEC 10 & SPEC 14: Zero-Unmount 플로팅 패널 크롬 레이어 */}
          <FloatingWindowLayer
            floatingGroups={layoutState.floatingGroups}
            views={views}
            activeTheme={activeTheme}
            floatingGroupDomRefs={floatingGroupDomRefs}
            promoteFloatingWindowFocus={promoteFloatingWindowFocus}
            handleFloatingWindowMoveDown={handleFloatingWindowMoveDown}
            handleFloatingWindowResizeDown={handleFloatingWindowResizeDown}
            handleTabPointerDown={handleTabPointerDown}
            onActivateFloatingTab={handleActivateFloatingTab}
            setTabContextMenu={setTabContextMenu}
            togglePinView={togglePinView}
            closeViewById={closeViewById}
            openViewInDocumentGroup={openViewInDocumentGroup}
            popoutView={popoutView}
          />

          {/* 단일 평면 Zero-Unmount 뷰 포털 */}
          <div className="pointer-events-none absolute inset-0">
            {mountedViewIds.map(viewId => {
              const vRect = geometry.viewRects[viewId];
              const isVisible = Boolean(vRect && vRect.visible);
              const vWidth = vRect ? vRect.width : 0;
              const vHeight = vRect ? vRect.height : 0;
              const vZIndex = vRect?.floating
                ? 31 + (vRect.zOrder || 1) * 2
                : 10;
              const spec = views[viewId];
              const ViewComponent = spec?.component;
              const viewRenderProps = {
                viewId,
                viewSpec: spec,
                params: spec?.params,
                groupId: vRect ? vRect.groupId : null,
                isActive: isVisible,
                width: vWidth,
                height: vHeight,
                layoutState,
                geometry,
                controller
              };
              return (
                <div
                  key={viewId}
                  id={`reddokia-panel-${viewId}`}
                  role="tabpanel"
                  aria-labelledby={`reddokia-tab-${viewId}`}
                  aria-hidden={!isVisible}
                  ref={el => {
                    viewDomRefs.current[viewId] = el;
                  }}
                  style={{
                    position: 'absolute',
                    top: vRect ? vRect.top : 0,
                    left: vRect ? vRect.left : 0,
                    width: vWidth,
                    height: vHeight,
                    zIndex: vZIndex,
                    visibility: isVisible ? 'visible' : 'hidden',
                    pointerEvents: isVisible ? 'auto' : 'none'
                  }}
                  className="reddokia-view-frame overflow-hidden"
                >
                  {ViewComponent ? (
                    <ViewComponent {...viewRenderProps} />
                  ) : spec?.render ? (
                    spec.render(viewRenderProps)
                  ) : renderView ? (
                    renderView(viewRenderProps)
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* 1차원 Sash 리사이즈 핸들 (z-20, SPEC 21 키보드 제어 포함) */}
          {geometry.sashes.map(sash => {
            const isHoriz = sash.orientation === 'horizontal';
            return (
              <div
                key={sash.id}
                role="separator"
                tabIndex={0}
                aria-orientation={sash.orientation}
                aria-label={`Resize ${sash.beforeId} and ${sash.afterId}`}
                ref={el => {
                  sashDomRefs.current[sash.id] = el;
                }}
                onPointerDown={e => handleSashPointerDown(e, sash)}
                onKeyDown={e => handleSashKeyDown(e, sash)}
                onDoubleClick={() => equalizeSplit(sash.splitId)}
                title="드래그 또는 포커스 후 방향키(←/→/↑/↓)로 크기 조절 · 더블클릭/Enter로 균등 분할"
                style={{
                  position: 'absolute',
                  top: sash.rect.top,
                  left: sash.rect.left,
                  width: sash.rect.width,
                  height: sash.rect.height
                }}
                className={`z-20 group/sash ${
                  isHoriz ? 'cursor-col-resize' : 'cursor-row-resize'
                } flex items-center justify-center focus:outline-none`}
              >
                <div
                  className={`${
                    isHoriz ? 'w-1 h-full' : 'h-1 w-full'
                  } bg-transparent group-hover/sash:bg-[var(--rd-accent)] group-focus/sash:bg-[var(--rd-accent-teal)] transition-colors rounded-full`}
                />
              </div>
            );
          })}

          {/* SPEC 09: 2차원 십자 교차점(Corner Sash Intersection) 동시 리사이즈 핸들 (z-25) */}
          {geometry.intersections.map(corner => (
            <div
              key={corner.id}
              ref={el => {
                cornerSashDomRefs.current[corner.id] = el;
              }}
              onPointerDown={e => handleCornerSashPointerDown(e, corner)}
              onDoubleClick={() => {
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
              title="드래그하여 가로·세로 동시 리사이즈 (2D Corner) · 더블클릭하여 십자 균등 분할"
              style={{
                position: 'absolute',
                top: corner.rect.top,
                left: corner.rect.left,
                width: corner.rect.width,
                height: corner.rect.height,
                zIndex: 25
              }}
              className="group/corner cursor-move flex items-center justify-center"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-transparent group-hover/corner:bg-[var(--rd-accent-teal)] group-hover/corner:shadow-[0_0_8px_var(--rd-accent-teal)] transition-all" />
            </div>
          ))}

          {/* SPEC 08 & SPEC 14: 무지연 Direct-DOM 도킹 가이드 프리뷰 레이어 & 스마트 픽셀 HUD */}
          <div
            ref={dropPreviewDomRef}
            style={{ display: 'none', position: 'absolute' }}
            className="pointer-events-none z-40 rounded-lg border-2 border-[var(--rd-accent-teal)] bg-[var(--rd-accent)]/25 backdrop-blur-[1px] items-center justify-center"
          >
            <span
              ref={dropPreviewLabelDomRef}
              className="ws-themed-popover px-2.5 py-1 rounded-md border border-[var(--rd-accent-teal)]/60 text-[var(--rd-accent-teal)] font-mono text-[11px] font-bold tracking-wider shadow-lg"
            />
          </div>
        </main>

        <WorkbenchEdgeBar
          side="right"
          showEdgeBars={effectiveShowRightEdgeBar}
          edgeBarsState={layoutState.edgeBars}
          edgeGroups={edgeGroups}
          views={views}
          isDraggingTab={Boolean(draggingTabInfo)}
          edgeBucketDomRefs={edgeBucketDomRefs}
          toggleGroupCollapse={toggleGroupCollapse}
        />
      </div>

      {showStatusBar && layoutState.statusBarVisible && (
        <WorkbenchStatusBar
          showEdgeBars={showEdgeBars}
          bottomBarEnabled={layoutState.edgeBars.bottom}
          edgeGroups={edgeGroups}
          edgeBucketDomRefs={edgeBucketDomRefs}
          activeGroupId={layoutState.activeGroupId}
          activeViewTitle={activeViewTitle}
          visibleGroupCount={visibleGroupCount}
          activeTheme={activeTheme}
          containerSize={containerSize}
          controller={controller}
          toggleEdgeSlot={toggleEdgeSlot}
          renderStatusBarRight={
            renderStatusBarRight ||
            (statusBarRightSlot ? () => statusBarRightSlot : undefined)
          }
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
          quickSplitGroup={quickSplitGroup}
          toggleMaximizeGroup={toggleMaximizeGroup}
          getTabContextMenuItems={effectiveGetTabContextMenuItems}
        />
      )}

      <div
        ref={dragGhostDomRef}
        style={{ display: 'none', position: 'fixed', top: 0, left: 0 }}
        className="ws-themed-popover pointer-events-none z-50 px-3 py-1.5 rounded-md border border-[var(--rd-accent-teal)] text-xs font-medium shadow-2xl items-center gap-1.5"
      >
        <ViewIcon
          name={draggingTabInfo ? views[draggingTabInfo.viewId]?.icon : undefined}
          className="w-3.5 h-3.5 text-[var(--rd-accent-teal)]"
        />
        <span>
          {draggingTabInfo
            ? draggingTabInfo.isGroupDrag
              ? `[GROUP] ${draggingTabInfo.sourceGroupId}`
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
          onClose={() => setCommandPaletteOpen(false)}
        />
      )}

      {/* SPEC 20: 멀티 모니터 네이티브 브라우저 팝아웃 윈도우 포털 */}
      {popoutWindows.map(pw => {
        const spec = views[pw.viewId];
        const ViewComponent = spec?.component;
        return (
          <PopoutWindowPortal
            key={pw.viewId}
            popout={pw}
            title={spec?.title || pw.viewId}
            icon={spec?.icon}
            activeTheme={activeTheme}
            rootCssVars={rootCssVars}
            onDockBack={vId => openViewInDocumentGroup(vId)}
            onPopoutResize={(vId, w, h) =>
              emitSingleViewResize(vId, `popout-${vId}`, 0, 0, w, h)
            }
          >
            {dims => {
              const popoutRenderProps = {
                viewId: pw.viewId,
                viewSpec: spec,
                params: spec?.params,
                groupId: `popout-${pw.viewId}`,
                isActive: true,
                width: dims.width,
                height: dims.height,
                layoutState,
                geometry,
                controller
              };
              return ViewComponent ? (
                <ViewComponent {...popoutRenderProps} />
              ) : spec?.render ? (
                spec.render(popoutRenderProps)
              ) : renderView ? (
                renderView(popoutRenderProps)
              ) : null;
            }}
          </PopoutWindowPortal>
        );
      })}

      {toastMsg && (
        <div className="fixed bottom-9 right-4 z-50 px-3.5 py-2 rounded-lg bg-[var(--rd-accent)] text-white text-xs font-medium shadow-xl flex items-center gap-2">
          <Check className="w-3.5 h-3.5" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
});

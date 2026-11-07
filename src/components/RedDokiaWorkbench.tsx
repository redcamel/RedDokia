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
  FloatingResizeDirection,
  LayoutNode,
  LayoutOrientation,
  Rect,
  RedDokiaCommandItem,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLayoutState,
  RedDokiaOpenViewOptions,
  RedDokiaResizeEvent,
  RedDokiaSerializedSnapshot,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSpec,
  RedDokiaWorkbenchProps,
  SashGeometry,
  SashIntersectionGeometry,
  SolvedGeometry,
  SplitNode
} from '../types';
import { DEFAULT_THEME_ID, REDDOKIA_THEMES } from '../themes';
import {
  cloneLayoutTree,
  closeOtherViewsInGroupInTree,
  closeViewByIdInTree,
  compileLayoutSchema,
  deserializeLayoutTree,
  dockGroupToRootEdgeInTree,
  dockGroupToTargetInTree,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  equalizeSplitChildrenInTree,
  normalizeTree,
  openViewInDocumentGroupInTree,
  reconcileRestoredTree,
  reorderGroupViewInTree,
  scanEdgeGroups,
  swapGroupsInTree,
  toggleEdgeSlotInTree,
  toggleNodeCollapseInTree
} from '../core/treeOps';
import {
  createSolvedGeometryBuffer,
  solveLayoutGeometry,
  TAB_HEADER_HEIGHT
} from '../core/geometrySolver';
import { createDockHitTargetBuffer, hitTestDockTarget } from '../core/hitTester';
import {
  applySashAxisDelta,
  prepareSashAxisSession
} from '../core/sashResizeController';
import { useWorkbenchShortcuts } from '../hooks/useWorkbenchShortcuts';
import { ViewIcon } from './ViewIcon';
import { WorkbenchTopBar } from './WorkbenchTopBar';
import { WorkbenchEdgeBar } from './WorkbenchEdgeBar';
import { WorkbenchStatusBar } from './WorkbenchStatusBar';
import { TabContextMenu } from './TabContextMenu';
import { CommandPaletteModal } from './CommandPaletteModal';
import { GridGroupView } from './GridGroupView';
import { FloatingWindowLayer } from './FloatingWindowLayer';

export const RedDokiaWorkbench = forwardRef<RedDokiaController, RedDokiaWorkbenchProps>(
  function RedDokiaWorkbench(
    {
      views: viewsInput,
      defaultLayout,
      renderView,
      renderEmptyCenter,
      renderGroupHeaderActions,
      renderTopBarRight,
      renderStatusBarRight,
      getTabContextMenuItems,
      onBeforeCloseView,
      themes = REDDOKIA_THEMES,
      defaultThemeId = DEFAULT_THEME_ID,
      defaultActiveGroupId = 'group-editor-1',
      title = 'RedDokia Workbench',
      logoText = 'RD',
      showTopBar = true,
      showEdgeBars = true,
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

    const pruneClosedDynamicViews = useCallback(
      (
        nextRoot: SplitNode,
        currentRuntimeViews?: Record<string, RedDokiaViewMetadataPatch>,
        nextFloatingGroups?: RedDokiaFloatingGroup[]
      ): Record<string, RedDokiaViewMetadataPatch> | undefined => {
        if (!currentRuntimeViews) return undefined;
        const mountedIds = new Set<string>();
        function collectMounted(node: LayoutNode) {
          if (node.type === 'group') {
            for (let i = 0; i < node.views.length; i++) {
              mountedIds.add(node.views[i]);
            }
          } else {
            for (let i = 0; i < node.children.length; i++) {
              collectMounted(node.children[i]);
            }
          }
        }
        collectMounted(nextRoot);

        if (nextFloatingGroups) {
          for (let i = 0; i < nextFloatingGroups.length; i++) {
            const fg = nextFloatingGroups[i];
            for (let j = 0; j < fg.views.length; j++) {
              mountedIds.add(fg.views[j]);
            }
          }
        }

        const nextRuntime: Record<string, RedDokiaViewMetadataPatch> = {};
        let hasEntries = false;
        for (const vId in currentRuntimeViews) {
          if (baseViews[vId] || mountedIds.has(vId)) {
            nextRuntime[vId] = currentRuntimeViews[vId];
            hasEntries = true;
          } else {
            delete dynamicComponentMapRef.current[vId];
            delete viewDomRefs.current[vId];
            delete prevViewDimsRef.current[vId];
          }
        }
        return hasEntries ? nextRuntime : undefined;
      },
      [baseViews]
    );

    const parseAndReconcileSnapshot = useCallback(
      (
        rawInput: string | Record<string, any>,
        requireVersionMatch: boolean,
        existingState?: RedDokiaLayoutState
      ): RedDokiaLayoutState | null => {
        try {
          const parsed =
            typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
          if (!parsed || typeof parsed !== 'object') return null;

          const targetVersion = String(storageVersion);

          // Case 1: 전체 스냅샷 포맷 (RedDokiaSerializedSnapshot 또는 localStorage 포맷)
          if (parsed.rootGrid && typeof parsed.rootGrid === 'object') {
            const savedVersion = String(parsed.version ?? '1');
            if (requireVersionMatch && savedVersion !== targetVersion) {
              return null;
            }

            const restoredTree = deserializeLayoutTree(
              JSON.stringify(parsed.rootGrid),
              fallbackTreeFactory
            );
            if (!restoredTree) return null;

            const validViewIds = new Set<string>(Object.keys(baseViews));
            let sanitizedRuntimeViews:
              | Record<string, RedDokiaViewMetadataPatch>
              | undefined;

            if (parsed.runtimeViews && typeof parsed.runtimeViews === 'object') {
              for (const vId in parsed.runtimeViews) {
                const patch = parsed.runtimeViews[vId] as
                  | RedDokiaViewMetadataPatch
                  | undefined;
                if (!patch) continue;
                const isBaseView = Boolean(baseViews[vId]);
                const hasValidTemplate = Boolean(
                  patch.templateId && baseViews[patch.templateId]
                );
                const hasDirectComp = Boolean(dynamicComponentMapRef.current[vId]);
                if (isBaseView || hasValidTemplate || hasDirectComp) {
                  if (!sanitizedRuntimeViews) sanitizedRuntimeViews = {};
                  sanitizedRuntimeViews[vId] = patch;
                  validViewIds.add(vId);
                }
              }
            }

            const reconciledTree = reconcileRestoredTree(
              restoredTree,
              validViewIds,
              fallbackTreeFactory
            );

            let restoredFloating: RedDokiaFloatingGroup[] | undefined;
            if (Array.isArray(parsed.floatingGroups)) {
              const cleanFloating: RedDokiaFloatingGroup[] = [];
              for (let i = 0; i < parsed.floatingGroups.length; i++) {
                const fg = parsed.floatingGroups[i] as RedDokiaFloatingGroup;
                if (!fg || !Array.isArray(fg.views)) continue;
                const validFgViews = fg.views.filter(v => validViewIds.has(v));
                if (validFgViews.length > 0) {
                  cleanFloating.push({
                    ...fg,
                    views: validFgViews,
                    activeViewId:
                      fg.activeViewId && validFgViews.includes(fg.activeViewId)
                        ? fg.activeViewId
                        : validFgViews[0]
                  });
                }
              }
              if (cleanFloating.length > 0) {
                restoredFloating = cleanFloating;
              }
            }

            return {
              version: targetVersion,
              wsTheme: parsed.wsTheme || existingState?.wsTheme || defaultThemeId,
              edgeBars: parsed.edgeBars ||
                existingState?.edgeBars || {
                  left: true,
                  right: true,
                  bottom: true
                },
              statusBarVisible:
                typeof parsed.statusBarVisible === 'boolean'
                  ? parsed.statusBarVisible
                  : existingState?.statusBarVisible ?? showStatusBar,
              activeGroupId:
                parsed.activeGroupId ||
                existingState?.activeGroupId ||
                defaultActiveGroupId,
              maximizedGroupId: null,
              rootGrid: reconciledTree,
              floatingGroups: restoredFloating,
              runtimeViews: sanitizedRuntimeViews
                ? pruneClosedDynamicViews(
                    reconciledTree,
                    sanitizedRuntimeViews,
                    restoredFloating
                  )
                : undefined
            };
          }

          // Case 2: 레거시 단일 SplitNode 트리 포맷 하위 호환 지원
          if (parsed.type === 'split' && !requireVersionMatch) {
            const restoredTree = deserializeLayoutTree(
              typeof rawInput === 'string' ? rawInput : JSON.stringify(parsed),
              fallbackTreeFactory
            );
            if (!restoredTree) return null;
            const validViewIds = new Set<string>(Object.keys(baseViews));
            const currentRuntime = existingState?.runtimeViews;
            if (currentRuntime) {
              for (const vId in currentRuntime) {
                validViewIds.add(vId);
              }
            }
            const reconciledTree = reconcileRestoredTree(
              restoredTree,
              validViewIds,
              fallbackTreeFactory
            );
            return {
              version: targetVersion,
              wsTheme: existingState?.wsTheme || defaultThemeId,
              edgeBars: existingState?.edgeBars || {
                left: true,
                right: true,
                bottom: true
              },
              statusBarVisible: existingState?.statusBarVisible ?? showStatusBar,
              activeGroupId: existingState?.activeGroupId || defaultActiveGroupId,
              maximizedGroupId: null,
              rootGrid: reconciledTree,
              floatingGroups: existingState?.floatingGroups,
              runtimeViews: pruneClosedDynamicViews(
                reconciledTree,
                currentRuntime,
                existingState?.floatingGroups
              )
            };
          }
        } catch {
          // Ignore invalid JSON
        }
        return null;
      },
      [
        storageVersion,
        fallbackTreeFactory,
        baseViews,
        defaultThemeId,
        showStatusBar,
        defaultActiveGroupId,
        pruneClosedDynamicViews
      ]
    );

    const [layoutState, setLayoutState] = useState<RedDokiaLayoutState>(() => {
      const targetVersion = String(storageVersion);
      if (storageKey && typeof window !== 'undefined') {
        try {
          const raw = window.localStorage.getItem(storageKey);
          if (raw) {
            const restored = parseAndReconcileSnapshot(raw, true);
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

        if (base) {
          merged[viewId] = {
            ...base,
            ...patch,
            params:
              patch.params !== undefined
                ? { ...(base.params || {}), ...patch.params }
                : base.params,
            component: directComp || base.component || template?.component,
            render: base.render || template?.render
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
            render: template?.render
          };
        }
      }
      return merged;
    }, [baseViews, layoutState.runtimeViews]);

    const activeTheme =
      themes[layoutState.wsTheme] ||
      themes[defaultThemeId] ||
      REDDOKIA_THEMES[DEFAULT_THEME_ID];

    const [containerSize, setContainerSize] = useState({ width: 1080, height: 620 });
    const [toastMsg, setToastMsg] = useState<string | null>(null);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [openOverflowGroupId, setOpenOverflowGroupId] = useState<string | null>(null);
    const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
    const [commandQuery, setCommandQuery] = useState('');
    const [selectedCommandIdx, setSelectedCommandIdx] = useState(0);
    const [draggingTabInfo, setDraggingTabInfo] = useState<{
      viewId: string;
      sourceGroupId: string;
      isGroupDrag?: boolean;
    } | null>(null);
    const [tabContextMenu, setTabContextMenu] = useState<{
      x: number;
      y: number;
      viewId: string;
      groupId: string;
    } | null>(null);

    const workbenchContainerRef = useRef<HTMLElement | null>(null);
    const groupDomRefs = useRef<Record<string, HTMLElement | null>>({});
    const floatingGroupDomRefs = useRef<Record<string, HTMLElement | null>>({});
    const tabListDomRefs = useRef<Record<string, HTMLDivElement | null>>({});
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

    const liveTreeRef = useRef<SplitNode>(layoutState.rootGrid);
    liveTreeRef.current = layoutState.rootGrid;
    const liveStateRef = useRef<RedDokiaLayoutState>(layoutState);
    liveStateRef.current = layoutState;
    const onViewResizeRef = useRef(onViewResize);
    onViewResizeRef.current = onViewResize;

    // 고빈도 Sash 드래그 및 탭 드래그 히트 테스트용 Zero-Allocation 재사용 버퍼
    const fastViewportRectRef = useRef<Rect>({ top: 0, left: 0, width: 1080, height: 620 });
    const fastGeometryBufferRef = useRef(createSolvedGeometryBuffer());
    const hitTargetBufferRef = useRef(createDockHitTargetBuffer());
    const sharedResizeEventRef = useRef<RedDokiaResizeEvent>({
      viewId: '',
      groupId: '',
      top: 0,
      left: 0,
      width: 0,
      height: 0
    });
    const prevViewDimsRef = useRef<Record<string, number>>(Object.create(null));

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
    }, [showTopBar, showEdgeBars, showStatusBar, layoutState.edgeBars, layoutState.statusBarVisible]);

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

    // SPEC 07: 활성 탭 변경 시 탭 헤더 내 가시 영역으로 자동 스크롤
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
            if (options.templateId !== undefined) patch.templateId = options.templateId;
            if (options.title !== undefined) patch.title = options.title;
            if (options.icon !== undefined) patch.icon = options.icon;
            if (options.badge !== undefined) patch.badge = options.badge;
            if (options.defaultRole !== undefined) patch.defaultRole = options.defaultRole;
            if (options.closable !== undefined) patch.closable = options.closable;
            if (options.dirty !== undefined) patch.dirty = options.dirty;
            if (options.pinned !== undefined) patch.pinned = options.pinned;
            if (options.params !== undefined) {
              patch.params = { ...(existingPatch.params || {}), ...options.params };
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
              prev.maximizedGroupId && prev.maximizedGroupId !== res.activeGroupId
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

    const closeViewById = useCallback(
      (viewId: string) => {
        const spec = views[viewId];
        if (spec?.closable === false || spec?.pinned) return;
        if (onBeforeCloseView && onBeforeCloseView(viewId, spec) === false) {
          return;
        }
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
            runtimeViews: pruneClosedDynamicViews(
              nextRoot,
              prev.runtimeViews,
              nextFloating
            )
          };
        });
      },
      [
        views,
        onBeforeCloseView,
        fallbackTreeFactory,
        pruneClosedDynamicViews,
        removeViewFromFloatingList
      ]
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
            runtimeViews: pruneClosedDynamicViews(
              nextRoot,
              prev.runtimeViews,
              nextFloating
            )
          };
        });
      },
      [fallbackTreeFactory, protectedViewIds, pruneClosedDynamicViews]
    );

    // SPEC 10: 뷰를 그리드에서 분리하여 Zero-Unmount 플로팅 패널로 띄움
    const floatView = useCallback(
      (viewId: string, rect?: Partial<Rect>) => {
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
          const w = Math.max(260, rect?.width || Math.round(containerSize.width * 0.42));
          const h = Math.max(200, rect?.height || Math.round(containerSize.height * 0.46));
          const offsetStep = (cleanedFloating.length % 5) * 26;
          const top =
            rect?.top ??
            Math.max(24, Math.round((containerSize.height - h) * 0.25) + offsetStep);
          const left =
            rect?.left ??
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

    const dockViewToTarget = useCallback(
      (viewId: string, targetGroupId: string, zone: DockZone) => {
        const defaultRole = views[viewId]?.defaultRole || 'any';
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

    const swapGroups = useCallback((sourceGroupId: string, targetGroupId: string) => {
      setLayoutState(prev => ({
        ...prev,
        activeGroupId: targetGroupId,
        maximizedGroupId: null,
        rootGrid: swapGroupsInTree(prev.rootGrid, sourceGroupId, targetGroupId)
      }));
    }, []);

    const equalizeSplit = useCallback((splitId: string) => {
      setLayoutState(prev => ({
        ...prev,
        rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId)
      }));
    }, []);

    const resetLayout = useCallback(() => {
      dynamicComponentMapRef.current = {};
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

    const quickSplitGroup = useCallback(
      (groupId: string, direction: LayoutOrientation, explicitViewId?: string) => {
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
        togglePinView: (viewId: string) => togglePinView(viewId),
        setViewDirty: (viewId: string, dirty: boolean) =>
          setViewDirty(viewId, dirty),
        closeView: (viewId: string) => closeViewById(viewId),
        activateView: (viewId: string) => openViewInDocumentGroup(viewId),
        splitGroup: (groupId: string, direction: LayoutOrientation) =>
          quickSplitGroup(groupId, direction),
        dockViewToGroup: (viewId: string, targetGroupId: string, zone: DockZone) =>
          dockViewToTarget(viewId, targetGroupId, zone),
        dockViewToEdge: (viewId: string, slot: EdgeSlot) => dockViewToEdge(viewId, slot),
        floatView: (viewId: string, rect?: Partial<Rect>) => floatView(viewId, rect),
        swapGroups: (sourceGroupId: string, targetGroupId: string) =>
          swapGroups(sourceGroupId, targetGroupId),
        toggleGroupCollapse: (groupId: string) => toggleGroupCollapse(groupId),
        toggleEdgeSlot: (slot: EdgeSlot) => toggleEdgeSlot(slot),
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
        exportLayoutJson: () => {
          const cur = liveStateRef.current;
          const snapshot: RedDokiaSerializedSnapshot = {
            __reddokiaSnapshot: true,
            version: String(cur.version ?? storageVersion),
            wsTheme: cur.wsTheme,
            edgeBars: cur.edgeBars,
            statusBarVisible: cur.statusBarVisible,
            activeGroupId: cur.activeGroupId,
            rootGrid: cur.rootGrid,
            floatingGroups: cur.floatingGroups,
            runtimeViews: cur.runtimeViews
          };
          return JSON.stringify(snapshot, null, 2);
        },
        importLayoutJson: (json: string) => {
          const restored = parseAndReconcileSnapshot(
            json,
            false,
            liveStateRef.current
          );
          if (!restored) return false;
          setLayoutState(restored);
          return true;
        },
        getLayoutState: () => liveStateRef.current
      }),
      [
        openViewInDocumentGroup,
        updateViewMetadata,
        togglePinView,
        setViewDirty,
        closeViewById,
        quickSplitGroup,
        dockViewToTarget,
        dockViewToEdge,
        floatView,
        swapGroups,
        toggleGroupCollapse,
        toggleEdgeSlot,
        toggleMaximizeGroup,
        equalizeSplit,
        resetLayout,
        storageVersion,
        parseAndReconcileSnapshot
      ]
    );

    useImperativeHandle(ref, () => controller, [controller]);

    // SPEC 11 & SPEC 17: IDE 표준 키보드 네비게이션 (입력창 포커스 가드 포함)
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

    const applyFastDomGeometry = useCallback(
      (workingTree: SplitNode, workingFloating?: RedDokiaFloatingGroup[]) => {
        const vp = fastViewportRectRef.current;
        vp.top = 0;
        vp.left = 0;
        vp.width = containerSize.width;
        vp.height = containerSize.height;

        const fastGeometry = solveLayoutGeometry(
          workingTree,
          vp,
          fastGeometryBufferRef.current,
          null,
          activeTheme.islandGap,
          workingFloating ?? liveStateRef.current.floatingGroups
        );

        const groupRects = fastGeometry.groupRects;
        const groupRefs = groupDomRefs.current;
        for (const gId in groupRects) {
          const el = groupRefs[gId];
          if (el) {
            const rect = groupRects[gId];
            el.style.top = `${rect.top}px`;
            el.style.left = `${rect.left}px`;
            el.style.width = `${rect.width}px`;
            el.style.height = `${rect.height}px`;
            el.style.display = rect.collapsed ? 'none' : 'flex';
          }
        }

        const viewRects = fastGeometry.viewRects;
        const viewRefs = viewDomRefs.current;
        for (const vId in viewRefs) {
          const el = viewRefs[vId];
          if (!el) continue;
          const vRect = viewRects[vId];
          if (vRect && vRect.visible) {
            el.style.top = `${vRect.top}px`;
            el.style.left = `${vRect.left}px`;
            el.style.width = `${vRect.width}px`;
            el.style.height = `${vRect.height}px`;
            el.style.zIndex = String(
              vRect.floating ? 31 + (vRect.zOrder || 1) * 2 : 10
            );
            el.style.visibility = 'visible';
            el.style.pointerEvents = 'auto';
          } else {
            el.style.visibility = 'hidden';
            el.style.pointerEvents = 'none';
          }
        }

        const fastSashes = fastGeometry.sashes;
        const sashRefs = sashDomRefs.current;
        for (let i = 0; i < fastSashes.length; i++) {
          const s = fastSashes[i];
          const sEl = sashRefs[s.id];
          if (sEl) {
            sEl.style.top = `${s.rect.top}px`;
            sEl.style.left = `${s.rect.left}px`;
            sEl.style.width = `${s.rect.width}px`;
            sEl.style.height = `${s.rect.height}px`;
          }
        }

        const fastCorners = fastGeometry.intersections;
        const cornerRefs = cornerSashDomRefs.current;
        for (let i = 0; i < fastCorners.length; i++) {
          const c = fastCorners[i];
          const cEl = cornerRefs[c.id];
          if (cEl) {
            cEl.style.top = `${c.rect.top}px`;
            cEl.style.left = `${c.rect.left}px`;
            cEl.style.width = `${c.rect.width}px`;
            cEl.style.height = `${c.rect.height}px`;
          }
        }

        emitChangedViewResizes(viewRects);
      },
      [containerSize, activeTheme.islandGap, emitChangedViewResizes]
    );

    // 1D Sash 리사이즈 핸들러
    const handleSashPointerDown = useCallback(
      (e: React.PointerEvent<HTMLDivElement>, sash: SashGeometry) => {
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const isHoriz = sash.orientation === 'horizontal';
        const workingTree = cloneLayoutTree(liveTreeRef.current);

        const session = prepareSashAxisSession(
          workingTree,
          sash,
          geometry.nodeRects,
          0
        );
        if (!session) return;

        let rafId = 0;
        const onPointerMove = (moveEvent: PointerEvent) => {
          const delta = isHoriz
            ? moveEvent.clientX - startX
            : moveEvent.clientY - startY;
          applySashAxisDelta(session, delta);
          if (rafId !== 0) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            applyFastDomGeometry(workingTree);
          });
        };

        const onPointerUp = () => {
          if (rafId !== 0) cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          setLayoutState(prev => ({
            ...prev,
            rootGrid:
              (normalizeTree(workingTree, true, fallbackTreeFactory) as SplitNode) ||
              workingTree
          }));
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
      },
      [geometry.nodeRects, applyFastDomGeometry, fallbackTreeFactory]
    );

    // SPEC 09: 2D Corner 교차점(십자/T자) 대각선 동시 리사이즈 핸들러
    const handleCornerSashPointerDown = useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>,
        corner: SashIntersectionGeometry
      ) => {
        e.preventDefault();
        e.stopPropagation();
        const startX = e.clientX;
        const startY = e.clientY;
        const workingTree = cloneLayoutTree(liveTreeRef.current);

        const sessionX = prepareSashAxisSession(
          workingTree,
          corner.horizSash,
          geometry.nodeRects,
          0
        );
        const sessionY = prepareSashAxisSession(
          workingTree,
          corner.vertSash,
          geometry.nodeRects,
          1
        );
        if (!sessionX && !sessionY) return;

        let rafId = 0;
        const onPointerMove = (moveEvent: PointerEvent) => {
          if (sessionX) {
            applySashAxisDelta(sessionX, moveEvent.clientX - startX);
          }
          if (sessionY) {
            applySashAxisDelta(sessionY, moveEvent.clientY - startY);
          }
          if (rafId !== 0) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            applyFastDomGeometry(workingTree);
          });
        };

        const onPointerUp = () => {
          if (rafId !== 0) cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          setLayoutState(prev => ({
            ...prev,
            rootGrid:
              (normalizeTree(workingTree, true, fallbackTreeFactory) as SplitNode) ||
              workingTree
          }));
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
      },
      [geometry.nodeRects, applyFastDomGeometry, fallbackTreeFactory]
    );

    // 탭 개별 드래그 또는 그룹 통째 드래그(SPEC 08) 통합 핸들러
    const startDockDragSession = useCallback(
      (
        e: React.PointerEvent<HTMLElement>,
        viewId: string,
        sourceGroupId: string,
        isGroupDrag = false
      ) => {
        const startX = e.clientX;
        const startY = e.clientY;
        let isDragging = false;

        const detectEdgeSlotAtPoint = (clientX: number, clientY: number): EdgeSlot | null => {
          const buckets = edgeBucketDomRefs.current;
          const slots: EdgeSlot[] = [
            'left-top',
            'left-bottom',
            'right-top',
            'right-bottom',
            'bottom'
          ];
          for (let i = 0; i < slots.length; i++) {
            const slot = slots[i];
            const el = buckets[slot];
            if (!el) continue;
            const r = el.getBoundingClientRect();
            if (
              clientX >= r.left &&
              clientX <= r.right &&
              clientY >= r.top &&
              clientY <= r.bottom
            ) {
              return slot;
            }
          }
          return null;
        };

        const onPointerMove = (moveEvent: PointerEvent) => {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;
          if (!isDragging) {
            if (dx * dx + dy * dy < 36) return;
            isDragging = true;
            setDraggingTabInfo({ viewId, sourceGroupId, isGroupDrag });
          }

          const ghostEl = dragGhostDomRef.current;
          if (ghostEl) {
            ghostEl.style.transform = `translate3d(${moveEvent.clientX + 12}px, ${
              moveEvent.clientY + 12
            }px, 0)`;
            ghostEl.style.display = 'flex';
          }

          const mainEl = workbenchContainerRef.current;
          if (!mainEl) return;
          const mainRect = mainEl.getBoundingClientRect();
          const localX = moveEvent.clientX - mainRect.left;
          const localY = moveEvent.clientY - mainRect.top;
          const hoveredEdge = isGroupDrag
            ? null
            : detectEdgeSlotAtPoint(moveEvent.clientX, moveEvent.clientY);

          const hit = hitTestDockTarget(
            localX,
            localY,
            containerSize.width,
            containerSize.height,
            geometry.groupRects,
            hoveredEdge,
            hitTargetBufferRef.current,
            liveStateRef.current.floatingGroups,
            sourceGroupId,
            isGroupDrag
          );

          // 실측 DOM 탭 경계 기반 정밀 탭 삽입 스냅 보정 (개별 탭 드래그 시)
          if (!isGroupDrag && hit.kind === 'tab-bar' && hit.groupId) {
            const tabListEl = tabListDomRefs.current[hit.groupId];
            const gRect = geometry.groupRects[hit.groupId];
            if (tabListEl && gRect) {
              const tabChildren = tabListEl.children;
              const tabCount = tabChildren.length;
              let measuredIdx = tabCount;
              let indicatorClientX = gRect.left + mainRect.left + 6;

              if (tabCount > 0) {
                for (let i = 0; i < tabCount; i++) {
                  const tabEl = tabChildren[i] as HTMLElement;
                  const tr = tabEl.getBoundingClientRect();
                  const midX = tr.left + tr.width * 0.5;
                  if (moveEvent.clientX < midX) {
                    measuredIdx = i;
                    indicatorClientX = tr.left - 2;
                    break;
                  }
                  if (i === tabCount - 1) {
                    measuredIdx = tabCount;
                    indicatorClientX = tr.right + 1;
                  }
                }
              }

              hit.tabInsertIndex = measuredIdx;
              const clampedLocalX = Math.max(
                gRect.left + 2,
                Math.min(
                  gRect.left + gRect.width - 6,
                  Math.round(indicatorClientX - mainRect.left)
                )
              );
              hit.previewRect.left = clampedLocalX;
            }
          }

          // SPEC 08 & SPEC 14: Direct-DOM 도킹 프리뷰 스마트 HUD 라벨 및 실시간 픽셀 치수 갱신 (Zero-Allocation)
          const previewEl = dropPreviewDomRef.current;
          const labelEl = dropPreviewLabelDomRef.current;
          if (previewEl) {
            if (
              hit.kind === 'none' ||
              (isGroupDrag && hit.groupId === sourceGroupId && hit.kind !== 'root-zone')
            ) {
              previewEl.style.display = 'none';
            } else {
              previewEl.style.display = 'flex';
              previewEl.style.top = `${hit.previewRect.top}px`;
              previewEl.style.left = `${hit.previewRect.left}px`;
              previewEl.style.width = `${hit.previewRect.width}px`;
              previewEl.style.height = `${hit.previewRect.height}px`;

              if (labelEl) {
                if (hit.kind === 'tab-bar' && !isGroupDrag) {
                  labelEl.style.display = 'none';
                } else {
                  labelEl.style.display = 'inline-block';
                  const pw = hit.previewRect.width;
                  const ph = hit.previewRect.height;
                  const dimText = `${pw} × ${ph} px`;
                  if (hit.kind === 'edge-slot' && hit.edgeSlot) {
                    labelEl.textContent = `EDGE DOCK · ${hit.edgeSlot.toUpperCase()} (${dimText})`;
                  } else if (hit.kind === 'root-zone' && hit.zone) {
                    labelEl.textContent = `ROOT SPLIT · FULL ${hit.zone.toUpperCase()} (${dimText})`;
                  } else if (hit.kind === 'floating-group') {
                    labelEl.textContent = `MERGE INTO FLOATING WINDOW (${dimText})`;
                  } else if (hit.kind === 'group-zone' && hit.zone) {
                    if (hit.zone === 'center') {
                      labelEl.textContent = isGroupDrag
                        ? `SWAP GROUPS · 위치 맞바꾸기 (${dimText})`
                        : `MERGE INTO TAB GROUP (${dimText})`;
                    } else {
                      labelEl.textContent = isGroupDrag
                        ? `MOVE GROUP · SPLIT ${hit.zone.toUpperCase()} (${dimText})`
                        : `SPLIT ${hit.zone.toUpperCase()} (${dimText})`;
                    }
                  } else if (isGroupDrag && hit.kind === 'tab-bar') {
                    labelEl.textContent = `SWAP GROUPS · 위치 맞바꾸기 (${dimText})`;
                  }
                }
              }
            }
          }
        };

        const onPointerUp = () => {
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);

          const previewEl = dropPreviewDomRef.current;
          if (previewEl) previewEl.style.display = 'none';
          const ghostEl = dragGhostDomRef.current;
          if (ghostEl) ghostEl.style.display = 'none';

          if (!isDragging) return;
          setDraggingTabInfo(null);

          const hit = hitTargetBufferRef.current;

          if (isGroupDrag) {
            if (hit.kind === 'root-zone' && hit.zone && hit.zone !== 'center') {
              const zone = hit.zone;
              setLayoutState(prev => {
                const res = dockGroupToRootEdgeInTree(
                  prev.rootGrid,
                  sourceGroupId,
                  zone,
                  fallbackTreeFactory
                );
                return {
                  ...prev,
                  activeGroupId: res.activeGroupId,
                  maximizedGroupId: null,
                  rootGrid: res.rootGrid
                };
              });
              showToast(`그룹 전체가 최외곽 [${zone.toUpperCase()}] 영역으로 이동되었습니다.`);
            } else if (
              (hit.kind === 'group-zone' || hit.kind === 'tab-bar') &&
              hit.groupId &&
              hit.groupId !== sourceGroupId
            ) {
              const targetGroupId = hit.groupId;
              const zone: DockZone =
                hit.kind === 'tab-bar' ? 'center' : hit.zone || 'center';
              setLayoutState(prev => {
                const res = dockGroupToTargetInTree(
                  prev.rootGrid,
                  sourceGroupId,
                  targetGroupId,
                  zone,
                  fallbackTreeFactory
                );
                return {
                  ...prev,
                  activeGroupId: res.activeGroupId,
                  maximizedGroupId: null,
                  rootGrid: res.rootGrid
                };
              });
              showToast(
                zone === 'center'
                  ? '두 그룹의 위치가 맞바뀌었습니다 (Swapped).'
                  : `그룹 전체가 [${zone.toUpperCase()}] 분할 영역으로 이동되었습니다.`
              );
            }
            return;
          }

          if (hit.kind === 'edge-slot' && hit.edgeSlot) {
            dockViewToEdge(viewId, hit.edgeSlot);
            showToast(
              `'${views[viewId]?.title || viewId}' 탭이 [${hit.edgeSlot}] 슬롯에 도킹되었습니다.`
            );
          } else if (
            hit.kind === 'root-zone' &&
            hit.zone &&
            hit.zone !== 'center'
          ) {
            dockViewToRootEdge(viewId, hit.zone);
            showToast(
              `'${views[viewId]?.title || viewId}' 탭이 워크벤치 최외곽 [${hit.zone.toUpperCase()}] 전체 분할 영역에 도킹되었습니다.`
            );
          } else if (hit.kind === 'floating-group' && hit.groupId) {
            const targetFloatingId = hit.groupId;
            setLayoutState(prev => {
              const nextRoot = closeViewByIdInTree(
                prev.rootGrid,
                viewId,
                fallbackTreeFactory
              );
              const cleaned =
                removeViewFromFloatingList(prev.floatingGroups, viewId) || [];
              let maxZ = 0;
              for (let i = 0; i < cleaned.length; i++) {
                if (cleaned[i].zOrder > maxZ) maxZ = cleaned[i].zOrder;
              }
              const mergedFloating = cleaned.map(fg => {
                if (fg.id !== targetFloatingId) return fg;
                const nextViews = fg.views.includes(viewId)
                  ? fg.views
                  : [...fg.views, viewId];
                return {
                  ...fg,
                  views: nextViews,
                  activeViewId: viewId,
                  zOrder: maxZ + 1
                };
              });
              return {
                ...prev,
                activeGroupId: targetFloatingId,
                maximizedGroupId: null,
                rootGrid: nextRoot,
                floatingGroups: mergedFloating
              };
            });
            showToast(
              `'${views[viewId]?.title || viewId}' 탭이 플로팅 창에 병합되었습니다.`
            );
          } else if (
            hit.kind === 'tab-bar' &&
            hit.groupId &&
            hit.tabInsertIndex !== null
          ) {
            const targetGroupId = hit.groupId;
            const targetIndex = hit.tabInsertIndex;
            setLayoutState(prev => {
              const nextFloating = removeViewFromFloatingList(
                prev.floatingGroups,
                viewId
              );
              return {
                ...prev,
                activeGroupId: targetGroupId,
                maximizedGroupId: null,
                floatingGroups: nextFloating,
                rootGrid: reorderGroupViewInTree(
                  prev.rootGrid,
                  targetGroupId,
                  viewId,
                  targetIndex,
                  fallbackTreeFactory,
                  pinnedViewIds
                )
              };
            });
          } else if (hit.kind === 'group-zone' && hit.groupId && hit.zone) {
            if (hit.groupId === sourceGroupId && hit.zone === 'center') return;
            dockViewToTarget(viewId, hit.groupId, hit.zone);
          }
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
      },
      [
        containerSize,
        geometry.groupRects,
        dockViewToEdge,
        dockViewToRootEdge,
        dockViewToTarget,
        fallbackTreeFactory,
        pinnedViewIds,
        removeViewFromFloatingList,
        showToast,
        views
      ]
    );

    const handleTabPointerDown = useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>,
        viewId: string,
        sourceGroupId: string
      ) => {
        if (e.button === 1) {
          if (views[viewId]?.closable !== false && !views[viewId]?.pinned) {
            e.preventDefault();
            e.stopPropagation();
            closeViewById(viewId);
          }
          return;
        }
        if (e.button !== 0) return;
        const targetEl = e.target as HTMLElement;
        if (targetEl.closest('button')) return;
        startDockDragSession(e, viewId, sourceGroupId, false);
      },
      [views, closeViewById, startDockDragSession]
    );

    // SPEC 10 & SPEC 14: 플로팅 창 포커스 승격, 헤더 드래그 이동 및 8방향 리사이즈 (120fps Direct-DOM)
    const promoteFloatingWindowFocus = useCallback((floatingId: string) => {
      setLayoutState(prev => {
        if (!prev.floatingGroups) return prev;
        let maxZ = 0;
        for (let i = 0; i < prev.floatingGroups.length; i++) {
          if (prev.floatingGroups[i].zOrder > maxZ) {
            maxZ = prev.floatingGroups[i].zOrder;
          }
        }
        const target = prev.floatingGroups.find(item => item.id === floatingId);
        if (target && target.zOrder === maxZ && prev.activeGroupId === floatingId) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: floatingId,
          floatingGroups: prev.floatingGroups.map(item =>
            item.id === floatingId ? { ...item, zOrder: maxZ + 1 } : item
          )
        };
      });
    }, []);

    const handleFloatingWindowMoveDown = useCallback(
      (e: React.PointerEvent<HTMLDivElement>, fg: RedDokiaFloatingGroup) => {
        if (e.button !== 0) return;
        const targetEl = e.target as HTMLElement;
        if (
          targetEl.closest('button') ||
          targetEl.closest('[data-reddokia-tab="true"]')
        ) {
          return;
        }
        e.preventDefault();
        e.stopPropagation();

        promoteFloatingWindowFocus(fg.id);

        const startX = e.clientX;
        const startY = e.clientY;
        const initTop = fg.top;
        const initLeft = fg.left;
        let nextTop = initTop;
        let nextLeft = initLeft;
        let rafId = 0;

        const frameEl = floatingGroupDomRefs.current[fg.id];
        const activeViewEl = fg.activeViewId
          ? viewDomRefs.current[fg.activeViewId]
          : null;

        const onPointerMove = (moveEvent: PointerEvent) => {
          nextTop = Math.max(
            0,
            Math.min(
              containerSize.height - TAB_HEADER_HEIGHT,
              initTop + (moveEvent.clientY - startY)
            )
          );
          nextLeft = Math.max(
            0,
            Math.min(
              containerSize.width - 120,
              initLeft + (moveEvent.clientX - startX)
            )
          );
          if (rafId !== 0) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            if (frameEl) {
              frameEl.style.top = `${nextTop}px`;
              frameEl.style.left = `${nextLeft}px`;
            }
            if (activeViewEl) {
              activeViewEl.style.top = `${nextTop + TAB_HEADER_HEIGHT}px`;
              activeViewEl.style.left = `${nextLeft + 1}px`;
            }
          });
        };

        const onPointerUp = () => {
          if (rafId !== 0) cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          setLayoutState(prev => ({
            ...prev,
            floatingGroups: prev.floatingGroups?.map(item =>
              item.id === fg.id ? { ...item, top: nextTop, left: nextLeft } : item
            )
          }));
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
      },
      [containerSize, promoteFloatingWindowFocus]
    );

    const handleFloatingWindowResizeDown = useCallback(
      (
        e: React.PointerEvent<HTMLDivElement>,
        fg: RedDokiaFloatingGroup,
        direction: FloatingResizeDirection = 'se'
      ) => {
        if (e.button !== 0) return;
        e.preventDefault();
        e.stopPropagation();

        promoteFloatingWindowFocus(fg.id);

        const startX = e.clientX;
        const startY = e.clientY;
        const initTop = fg.top;
        const initLeft = fg.left;
        const initW = fg.width;
        const initH = fg.height;
        const minW = 240;
        const minH = 160;

        let nextTop = initTop;
        let nextLeft = initLeft;
        let nextW = initW;
        let nextH = initH;
        let rafId = 0;

        const frameEl = floatingGroupDomRefs.current[fg.id];
        const activeViewId = fg.activeViewId;
        const activeViewEl = activeViewId
          ? viewDomRefs.current[activeViewId]
          : null;

        const hasN = direction === 'n' || direction === 'nw' || direction === 'ne';
        const hasS = direction === 's' || direction === 'sw' || direction === 'se';
        const hasW = direction === 'w' || direction === 'nw' || direction === 'sw';
        const hasE = direction === 'e' || direction === 'ne' || direction === 'se';

        const onPointerMove = (moveEvent: PointerEvent) => {
          const dx = moveEvent.clientX - startX;
          const dy = moveEvent.clientY - startY;

          if (hasE) {
            nextW = Math.max(
              minW,
              Math.min(containerSize.width - initLeft, initW + dx)
            );
          } else if (hasW) {
            const maxWestShift = initW - minW;
            const clampedDx = Math.max(-initLeft, Math.min(maxWestShift, dx));
            nextLeft = initLeft + clampedDx;
            nextW = initW - clampedDx;
          }

          if (hasS) {
            nextH = Math.max(
              minH,
              Math.min(containerSize.height - initTop, initH + dy)
            );
          } else if (hasN) {
            const maxNorthShift = initH - minH;
            const clampedDy = Math.max(-initTop, Math.min(maxNorthShift, dy));
            nextTop = initTop + clampedDy;
            nextH = initH - clampedDy;
          }

          if (rafId !== 0) cancelAnimationFrame(rafId);
          rafId = requestAnimationFrame(() => {
            rafId = 0;
            if (frameEl) {
              frameEl.style.top = `${nextTop}px`;
              frameEl.style.left = `${nextLeft}px`;
              frameEl.style.width = `${nextW}px`;
              frameEl.style.height = `${nextH}px`;
            }
            const vTop = nextTop + TAB_HEADER_HEIGHT;
            const vLeft = nextLeft + 1;
            const vW = Math.max(0, nextW - 2);
            const vH = Math.max(0, nextH - TAB_HEADER_HEIGHT - 1);
            if (activeViewEl) {
              activeViewEl.style.top = `${vTop}px`;
              activeViewEl.style.left = `${vLeft}px`;
              activeViewEl.style.width = `${vW}px`;
              activeViewEl.style.height = `${vH}px`;
            }
            if (activeViewId) {
              emitSingleViewResize(activeViewId, fg.id, vTop, vLeft, vW, vH);
            }
          });
        };

        const onPointerUp = () => {
          if (rafId !== 0) cancelAnimationFrame(rafId);
          window.removeEventListener('pointermove', onPointerMove);
          window.removeEventListener('pointerup', onPointerUp);
          setLayoutState(prev => ({
            ...prev,
            floatingGroups: prev.floatingGroups?.map(item =>
              item.id === fg.id
                ? {
                    ...item,
                    top: nextTop,
                    left: nextLeft,
                    width: nextW,
                    height: nextH
                  }
                : item
            )
          }));
        };

        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
      },
      [containerSize, promoteFloatingWindowFocus, emitSingleViewResize]
    );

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

      for (const trackedId of activeSet) {
        if (!openSet.has(trackedId)) {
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
    }, [layoutState.rootGrid, layoutState.floatingGroups, views, viewIds]);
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
      views[geometry.groupRects[layoutState.activeGroupId]?.node?.activeViewId || '']
        ?.title || layoutState.activeGroupId;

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

    const rootCssVars = useMemo(
      () =>
        ({
          backgroundColor: activeTheme.shellBg,
          color: activeTheme.textMain,
          '--rd-shell-bg': activeTheme.shellBg,
          '--rd-toolbar-bg': activeTheme.toolbarBg,
          '--rd-stripe-bg': activeTheme.stripeBg,
          '--rd-group-header-bg': activeTheme.groupHeaderBg,
          '--rd-editor-bg': activeTheme.editorBg,
          '--rd-panel-bg': activeTheme.panelBg,
          '--rd-border': activeTheme.border,
          '--rd-accent': activeTheme.accent,
          '--rd-accent-teal': activeTheme.accentTeal || activeTheme.accent,
          '--rd-text-main': activeTheme.textMain,
          '--rd-text-muted': activeTheme.textMuted,
          '--rd-tab-active-bg': activeTheme.tabActiveBg,
          '--rd-tab-inactive-bg': activeTheme.tabInactiveBg,
          '--rd-island-radius': activeTheme.islandRadius
        }) as React.CSSProperties,
      [activeTheme]
    );

    return (
      <div
        onClick={() => {
          if (openMenu) setOpenMenu(null);
          if (openOverflowGroupId) setOpenOverflowGroupId(null);
          if (tabContextMenu) setTabContextMenu(null);
        }}
        style={rootCssVars}
        className="w-full h-full flex-1 min-h-0 flex flex-col overflow-hidden select-none font-sans"
      >
        <style>{`
          .ws-themed-header { background-color: ${activeTheme.toolbarBg} !important; border-color: ${activeTheme.border} !important; color: ${activeTheme.textMain} !important; }
          .ws-themed-stripe { background-color: ${activeTheme.stripeBg} !important; border-color: ${activeTheme.border} !important; }
          .ws-themed-group { background-color: ${activeTheme.panelBg} !important; border-color: ${activeTheme.border} !important; border-radius: ${activeTheme.islandRadius} !important; }
          .ws-themed-tabbar { background-color: ${activeTheme.groupHeaderBg} !important; border-color: ${activeTheme.border} !important; }
          .ws-themed-editor { background-color: ${activeTheme.editorBg} !important; color: ${activeTheme.textMain} !important; }
          .ws-themed-popover { background-color: ${activeTheme.panelBg} !important; border-color: ${activeTheme.border} !important; color: ${activeTheme.textMain} !important; }
          .ws-themed-muted { color: ${activeTheme.textMuted} !important; }
        `}</style>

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
            renderTopBarRight={renderTopBarRight}
          />
        )}

        <div className="flex-1 flex min-h-0 relative overflow-hidden">
          <WorkbenchEdgeBar
            side="left"
            showEdgeBars={showEdgeBars}
            edgeBarsState={layoutState.edgeBars}
            edgeGroups={edgeGroups}
            views={views}
            isDraggingTab={Boolean(draggingTabInfo)}
            edgeBucketDomRefs={edgeBucketDomRefs}
            toggleGroupCollapse={toggleGroupCollapse}
          />

          <main
            ref={workbenchContainerRef}
            style={{ backgroundColor: activeTheme.shellBg }}
            className="flex-1 relative overflow-hidden"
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

            {/* SPEC 10 & SPEC 14: Zero-Unmount 플로팅 패널 크롬 레이어 (zIndex: 30 + zOrder*2) */}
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
            />

            {/* 단일 평면 Zero-Unmount 뷰 포털 (그리드 뷰: z-10, 플로팅 뷰: z-(31 + zOrder*2)) */}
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
                      borderBottomLeftRadius: activeTheme.islandRadius,
                      borderBottomRightRadius: activeTheme.islandRadius,
                      visibility: isVisible ? 'visible' : 'hidden',
                      pointerEvents: isVisible ? 'auto' : 'none'
                    }}
                    className="overflow-hidden"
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

            {/* 1차원 Sash 리사이즈 핸들 (z-20) */}
            {geometry.sashes.map(sash => {
              const isHoriz = sash.orientation === 'horizontal';
              return (
                <div
                  key={sash.id}
                  role="separator"
                  aria-orientation={sash.orientation}
                  ref={el => {
                    sashDomRefs.current[sash.id] = el;
                  }}
                  onPointerDown={e => handleSashPointerDown(e, sash)}
                  onDoubleClick={() => equalizeSplit(sash.splitId)}
                  title="드래그하여 크기 조절 · 더블클릭하여 균등 분할"
                  style={{
                    position: 'absolute',
                    top: sash.rect.top,
                    left: sash.rect.left,
                    width: sash.rect.width,
                    height: sash.rect.height
                  }}
                  className={`z-20 group/sash ${
                    isHoriz ? 'cursor-col-resize' : 'cursor-row-resize'
                  } flex items-center justify-center`}
                >
                  <div
                    className={`${
                      isHoriz ? 'w-1 h-full' : 'h-1 w-full'
                    } bg-transparent group-hover/sash:bg-indigo-500 transition-colors rounded-full`}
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

            {/* SPEC 08 & SPEC 14: 무지연(Zero-Latency) Direct-DOM 도킹 가이드 프리뷰 레이어 & 스마트 픽셀 HUD */}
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
            showEdgeBars={showEdgeBars}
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
            renderStatusBarRight={renderStatusBarRight}
          />
        )}

        {/* 경량 탭 우클릭 컨텍스트 메뉴 */}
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
            getTabContextMenuItems={getTabContextMenuItems}
          />
        )}

        {/* Direct-DOM 드래그 탭/그룹 고스트 칩 */}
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

        {/* 커맨드 팔레트 (Ctrl+K) */}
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

        {toastMsg && (
          <div className="fixed bottom-9 right-4 z-50 px-3.5 py-2 rounded-lg bg-[var(--rd-accent)] text-white text-xs font-medium shadow-xl flex items-center gap-2">
            <Check className="w-3.5 h-3.5" />
            <span>{toastMsg}</span>
          </div>
        )}
      </div>
    );
  }
);

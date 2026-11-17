import {
  createSolvedGeometryBuffer,
  solveLayoutGeometry,
} from './geometrySolver';
import {
  LayoutHistoryManager,
  isStructuralLayoutChange,
} from './layoutHistory';
import {
  type AutoCollapseTarget,
  evaluateResponsiveCollapse,
} from './responsiveCollapse';
import {
  createSerializedSnapshotJson,
  parseAndReconcileSnapshot,
  pruneClosedDynamicViews,
} from './snapshotSerializer';
import {
  activateOrToggleEdgeViewInTree,
  cloneLayoutTree,
  closeAllViewsInGroupInTree,
  closeOtherViewsInGroupInTree,
  closeSavedViewsInGroupInTree,
  closeViewByIdInTree,
  closeViewsToRightInGroupInTree,
  compileLayoutSchema,
  createFallbackContentsTree,
  dockViewToEdgeSlotInTree,
  dockViewToRootEdgeInTree,
  dockViewToTargetInTree,
  equalizeSplitChildrenInTree,
  extractGroupViewsForFloatingInTree,
  findAdjacentGroupId,
  openViewInDocumentGroupInTree,
  reorderGroupViewInTree,
  resolveGroupIdInTree,
  scanEdgeGroups,
  swapGroupsInTree,
  toggleEdgeSlotInTree,
  toggleNodeCollapseInTree,
} from './treeOps';
import { resolveRedDokiaLocale } from './locales';
import { DEFAULT_THEME_ID, REDDOKIA_THEMES } from './themes';
import type {
  DockZone,
  EdgeGroupsScanResult,
  EdgeSlot,
  GroupNode,
  LayoutNode,
  LayoutOrientation,
  Rect,
  RedDokiaController,
  RedDokiaFloatingGroup,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaLocale,
  RedDokiaLocaleStrings,
  RedDokiaOpenViewOptions,
  RedDokiaOptions,
  RedDokiaPopoutWindow,
  RedDokiaStatusBarSchema,
  RedDokiaTheme,
  RedDokiaTopBarSchema,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSchema,
  RedDokiaZoneLayoutShorthand,
  SolvedGeometry,
  SplitNode,
} from './types';
import {
  normalizeFloatingZOrders,
  reconcilePopoutWindowsWithLayout,
  removeViewFromPopoutWindows,
} from './interactions/floatingUtils';

/**
 * Extracts the initial `edgeDrawerSlots` boolean lookup map from `GroupNode.drawer` declarations in a compiled layout tree.
 *
 * @ko 컴파일된 레이아웃 트리의 `GroupNode.drawer` 선언으로부터 `EdgeSlot`별 드로어 여부 맵을 추출합니다.
 */
function extractEdgeDrawerSlotsFromTree(
  root: LayoutNode
): Partial<Record<EdgeSlot, boolean>> {
  const out: Partial<Record<EdgeSlot, boolean>> = {};
  const walk = (node: LayoutNode) => {
    if (node.type === 'group') {
      if (node.edgeSlot && node.drawer) {
        out[node.edgeSlot] = true;
      }
    } else {
      for (let i = 0; i < node.children.length; i++) {
        walk(node.children[i]);
      }
    }
  };
  walk(root);
  return out;
}

/**
 * Converts a view ID (e.g. `'scene-explorer'`, `'sceneExplorer'`, `'file_tree'`) into a human-readable title (`'Scene Explorer'`, `'File Tree'`).
 *
 * @ko 뷰 ID 문자열(예: `'scene-explorer'`, `'sceneExplorer'`)을 사람이 읽기 좋은 탭 제목(`'Scene Explorer'`)으로 자동 변환합니다.
 */
export function humanizeViewId(id: string): string {
  if (!id) return 'View';
  return id
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (ch) => ch.toUpperCase());
}

/**
 * Builds a default IDE layout when `layout` is omitted.
 * Automatically arranges views into `left`, `center`, `right`, and `bottom` zones when `defaultSlot` or mixed `defaultRole` metadata is present.
 *
 * @ko `layout`이 생략되었을 때 기본 워크벤치 레이아웃 트리를 생성합니다. 뷰에 `defaultSlot` 또는 `defaultRole`이 지정된 경우 좌·중·우·하단 영역으로 자동 배치합니다.
 */
export function createDefaultWorkbenchTree(views: RedDokiaViewSchema[]): SplitNode {
  if (views.length === 0) {
    return createFallbackContentsTree();
  }

  const hasExplicitSlot = views.some((v) => Boolean(v.defaultSlot));
  const hasToolRole = views.some((v) => v.defaultRole === 'tool');
  const hasNonToolRole = views.some((v) => v.defaultRole !== 'tool');

  if (hasExplicitSlot || (hasToolRole && hasNonToolRole)) {
    const leftTopEdgeBar: string[] = [];
    const leftBottomEdgeBar: string[] = [];
    const contents: string[] = [];
    const rightTopEdgeBar: string[] = [];
    const rightBottomEdgeBar: string[] = [];
    const bottomLeftEdgeBar: string[] = [];
    const bottomRightEdgeBar: string[] = [];

    for (let i = 0; i < views.length; i++) {
      const { id, defaultSlot: slot, defaultRole } = views[i];
      if (slot === 'left-top') {
        leftTopEdgeBar.push(id);
      } else if (slot === 'left-bottom') {
        leftBottomEdgeBar.push(id);
      } else if (slot === 'right-top') {
        rightTopEdgeBar.push(id);
      } else if (slot === 'right-bottom') {
        rightBottomEdgeBar.push(id);
      } else if (slot === 'bottom-left') {
        bottomLeftEdgeBar.push(id);
      } else if (slot === 'bottom-right') {
        bottomRightEdgeBar.push(id);
      } else if (slot === 'contents') {
        contents.push(id);
      } else if (defaultRole === 'tool') {
        leftTopEdgeBar.push(id);
      } else {
        contents.push(id);
      }
    }

    return compileLayoutSchema({
      leftTopEdgeBar,
      leftBottomEdgeBar,
      contents,
      rightTopEdgeBar,
      rightBottomEdgeBar,
      bottomLeftEdgeBar,
      bottomRightEdgeBar,
    });
  }

  const viewIds = views.map((v) => v.id);
  return compileLayoutSchema({
    contents: {
      id: 'group-editor-1',
      size: 1000,
      children: viewIds,
      activeViewId: viewIds[0] || null,
    },
  });
}

/**
 * Normalizes the `views` option (array or record) into a `RedDokiaViewSchema[]` array with resolved fallback titles.
 *
 * @ko `views` 옵션(배열 또는 레코드 맵)을 `title`이 보장된 `RedDokiaViewSchema[]` 배열로 정규화합니다.
 */
export function normalizeViewsInput(
  views: RedDokiaViewSchema[] | Record<string, RedDokiaViewSchema> | undefined
): RedDokiaViewSchema[] {
  if (!views) return [];
  const rawList = Array.isArray(views) ? views : Object.values(views);
  return rawList.map((v) => {
    const { id, title, defaultSlot, defaultRole } = v;
    const needsTitle = !title;
    const isToolSlot =
      defaultSlot &&
      defaultSlot !== 'contents' &&
      defaultRole === undefined;
    if (!needsTitle && !isToolSlot) return v;
    return {
      ...v,
      title: title || humanizeViewId(id),
      defaultRole: defaultRole ?? (isToolSlot ? 'tool' : undefined),
    };
  });
}

/**
 * Resolves the initial normalized `SplitNode` layout tree from `options`.
 *
 * @ko 옵션으로부터 초기 정규화된 `SplitNode` 레이아웃 트리를 생성합니다.
 */
function resolveInitialLayoutTree(
  layout: RedDokiaLayoutSchema | undefined,
  views: RedDokiaViewSchema[] | Record<string, RedDokiaViewSchema>
): SplitNode {
  if (layout) {
    return compileLayoutSchema(layout);
  }
  return createDefaultWorkbenchTree(normalizeViewsInput(views));
}

function listAllGroupsInTree(node: LayoutNode): GroupNode[] {
  const out: GroupNode[] = [];
  function walk(n: LayoutNode) {
    if (n.type === 'group') {
      out.push(n);
    } else {
      for (let i = 0; i < n.children.length; i++) {
        walk(n.children[i]);
      }
    }
  }
  walk(node);
  return out;
}

export function findGroupByIdInTree(
  node: LayoutNode,
  groupId: string
): GroupNode | null {
  function searchExact(n: LayoutNode, id: string): GroupNode | null {
    if (n.type === 'group') {
      return n.id === id ? n : null;
    }
    for (let i = 0; i < n.children.length; i++) {
      const found = searchExact(n.children[i], id);
      if (found) return found;
    }
    return null;
  }
  const exact = searchExact(node, groupId);
  if (exact) return exact;
  if (node.type === 'split') {
    const resolvedId = resolveGroupIdInTree(node, groupId);
    if (resolvedId !== groupId) {
      return searchExact(node, resolvedId);
    }
  }
  return null;
}

export function findGroupOfViewInTree(
  node: LayoutNode,
  viewId: string
): GroupNode | null {
  if (node.type === 'group') {
    return node.views.includes(viewId) ? node : null;
  }
  for (let i = 0; i < node.children.length; i++) {
    const found = findGroupOfViewInTree(node.children[i], viewId);
    if (found) return found;
  }
  return null;
}

export function activateViewInGroupInTree(
  root: SplitNode,
  viewId: string,
  groupId?: string
): SplitNode {
  const clone = cloneLayoutTree(root);
  function walk(node: LayoutNode, parent: SplitNode | null = null): boolean {
    if (node.type === 'group') {
      if (
        (groupId ? node.id === groupId : true) &&
        node.views.includes(viewId)
      ) {
        node.activeViewId = viewId;
        node.collapsed = false;
        if (parent) parent.collapsed = false;
        return true;
      }
      return false;
    }
    for (let i = 0; i < node.children.length; i++) {
      if (walk(node.children[i], node)) return true;
    }
    return false;
  }
  walk(clone, null);
  return clone;
}

export function setGroupCollapsedInTree(
  root: SplitNode,
  groupId: string,
  collapsed: boolean
): SplitNode {
  const grp = findGroupByIdInTree(root, groupId);
  if (!grp || Boolean(grp.collapsed) === collapsed) return root;
  return toggleNodeCollapseInTree(root, groupId);
}

function toggleGroupLockStateInTree(
  root: SplitNode,
  groupId: string
): SplitNode {
  const clone = cloneLayoutTree(root);
  const grp = findGroupByIdInTree(clone, groupId);
  if (grp) {
    grp.locked = !grp.locked;
  }
  return clone;
}

/**
 * Listener callback signature invoked whenever `RedDokiaStore` state changes.
 *
 * @ko `RedDokiaStore` 내부 상태가 변경될 때마다 호출되는 리스너 콜백 타입입니다.
 */
export type RedDokiaStoreListener = () => void;

/**
 * Pure TypeScript headless state store and 42-method `RedDokiaController` engine.
 * Contains zero framework dependencies and drives `reddokia` and all framework adapters.
 *
 * @ko 프레임워크 의존성이 전혀 없는 순수 TypeScript 상태 저장소이자 42개 메서드를 제공하는 `RedDokiaController` 상태 머신 클래스입니다.
 */
export class RedDokiaStore {
  public options: RedDokiaOptions;
  public layoutState: RedDokiaLayoutState;
  public popoutWindows: RedDokiaPopoutWindow[] = [];
  public mruViewIds: string[] = [];
  public everMountedViewIds: Set<string> = new Set();
  public dynamicRegisteredSpecs: Map<string, RedDokiaViewSchema> = new Map();
  public localeOverride: RedDokiaLocale | null = null;
  public activePresetId: string | null = null;
  public containerSize: { width: number; height: number } = {
    width: 1280,
    height: 800,
  };
  public drawerSizeOverrides: Partial<Record<EdgeSlot, number>> = {};
  public toastMessage: string | null = null;
  public renamingTab: { groupId: string; viewId: string; value: string } | null =
    null;
  public contextMenu: {
    x: number;
    y: number;
    viewId: string;
    groupId: string;
  } | null = null;
  public commandPaletteOpen = false;
  public commandQuery = '';
  public commandIndex = 0;
  public quickSwitchOpen = false;
  public quickSwitchIndex = 0;
  public focusedSashId: string | null = null;
  public keyboardResizingSashId: string | null = null;
  public floatingSnapGuides: { x: number | null; y: number | null } = {
    x: null,
    y: null,
  };

  public readonly history = new LayoutHistoryManager(30);
  public readonly controller: RedDokiaController;

  #autoCollapsedTargets: Set<AutoCollapseTarget> = new Set();
  #geometryBuffer: SolvedGeometry = createSolvedGeometryBuffer();
  #listeners: Set<RedDokiaStoreListener> = new Set();
  #toastTimer: ReturnType<typeof setTimeout> | null = null;
  #onOpenCommandPaletteHook?: () => void;

  constructor(options: RedDokiaOptions) {
    this.options = options;
    this.layoutState = this.#createInitialState(options);
    this.#syncEverMountedViews();
    this.#syncInitialMru();
    this.controller = this.#buildController();
  }

  public getFallbackTreeFactory(): () => SplitNode {
    return () =>
      resolveInitialLayoutTree(this.options.layout, this.options.views);
  }

  public getNormalizedViewsList(): RedDokiaViewSchema[] {
    return normalizeViewsInput(this.options.views);
  }

  public getBaseViewsRecord(): Record<string, RedDokiaViewSchema> {
    const out: Record<string, RedDokiaViewSchema> = {};
    const list = this.getNormalizedViewsList();
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      out[v.id] = v;
    }
    return out;
  }

  public getActiveTopBarSpec(
    opts: RedDokiaOptions = this.options
  ): RedDokiaTopBarSchema | null {
    if (this.activePresetId && opts.presets) {
      const p = opts.presets.find((item) => item.id === this.activePresetId);
      if (p) {
        const pSchema =
          typeof p.layout === 'function' ? p.layout() : p.layout;
        if (pSchema && typeof pSchema === 'object' && 'topBar' in pSchema) {
          const tb = (pSchema as RedDokiaZoneLayoutShorthand).topBar;
          if (!tb) return null;
          return tb === true ? {} : tb;
        }
      }
    }
    const baseSchema = opts.layout;
    if (
      baseSchema &&
      typeof baseSchema === 'object' &&
      'topBar' in baseSchema
    ) {
      const tb = (baseSchema as RedDokiaZoneLayoutShorthand).topBar;
      if (!tb) return null;
      return tb === true ? {} : tb;
    }
    return null;
  }

  public getActiveStatusBarSpec(
    opts: RedDokiaOptions = this.options
  ): RedDokiaStatusBarSchema | null {
    if (this.activePresetId && opts.presets) {
      const p = opts.presets.find((item) => item.id === this.activePresetId);
      if (p) {
        const pSchema =
          typeof p.layout === 'function' ? p.layout() : p.layout;
        if (pSchema && typeof pSchema === 'object' && 'statusBar' in pSchema) {
          const sb = (pSchema as RedDokiaZoneLayoutShorthand).statusBar;
          if (!sb) return null;
          return sb === true ? {} : sb;
        }
      }
    }
    const baseSchema = opts.layout;
    if (
      baseSchema &&
      typeof baseSchema === 'object' &&
      'statusBar' in baseSchema
    ) {
      const sb = (baseSchema as RedDokiaZoneLayoutShorthand).statusBar;
      if (!sb) return null;
      return sb === true ? {} : sb;
    }
    return null;
  }

  public isTopBarEnabled(opts: RedDokiaOptions = this.options): boolean {
    return this.getActiveTopBarSpec(opts) !== null;
  }

  public isStatusBarEnabled(opts: RedDokiaOptions = this.options): boolean {
    return this.getActiveStatusBarSpec(opts) !== null;
  }

  public isLeftEdgeBarEnabled(rootGrid?: LayoutNode): boolean {
    const tree = rootGrid || this.layoutState?.rootGrid;
    if (!tree) return false;
    const all = listAllGroupsInTree(tree);
    return all.some((g) =>
      Boolean(
        (g.edgeSlot?.startsWith('left') || g.edgeSlot === 'bottom-left') &&
          (g.edgeBar || g.drawer)
      )
    );
  }

  public isRightEdgeBarEnabled(rootGrid?: LayoutNode): boolean {
    const tree = rootGrid || this.layoutState?.rootGrid;
    if (!tree) return false;
    const all = listAllGroupsInTree(tree);
    return all.some((g) =>
      Boolean(
        (g.edgeSlot?.startsWith('right') || g.edgeSlot === 'bottom-right') &&
          (g.edgeBar || g.drawer)
      )
    );
  }

  #createInitialState(
    opts: RedDokiaOptions
  ): RedDokiaLayoutState {
    const {
      storageVersion,
      defaultThemeId: optDefaultThemeId,
      layout,
      views,
      defaultActiveGroupId: optDefaultActiveGroupId,
      storageKey,
    } = opts;
    const versionStr =
      storageVersion !== undefined ? String(storageVersion) : '1';
    const defaultThemeId = optDefaultThemeId || DEFAULT_THEME_ID;

    const fallbackFactory = () => resolveInitialLayoutTree(layout, views);
    const rootGrid = fallbackFactory();
    const initialEdgeDrawers = extractEdgeDrawerSlotsFromTree(rootGrid);
    const showLeftEdgeBar = this.isLeftEdgeBarEnabled(rootGrid);
    const showRightEdgeBar = this.isRightEdgeBarEnabled(rootGrid);
    const showStatusBar = this.isStatusBarEnabled(opts);
    const allGroups = listAllGroupsInTree(rootGrid);
    const contentsGrp =
      allGroups.find((g) => g.isContentsRootGroup || g.role === 'document') ||
      allGroups[0];
    const defaultActiveGroupId =
      optDefaultActiveGroupId || contentsGrp?.id || 'group-editor-1';

    if (storageKey && typeof localStorage !== 'undefined') {
      try {
        const raw = localStorage.getItem(storageKey);
        if (raw) {
          const baseViews: Record<string, RedDokiaViewSchema> = {};
          const list = normalizeViewsInput(views);
          for (let i = 0; i < list.length; i++) {
            baseViews[list[i].id] = list[i];
          }
          const restored = parseAndReconcileSnapshot(raw, {
            storageVersion: versionStr,
            requireVersionMatch: storageVersion !== undefined,
            baseViews,
            fallbackTreeFactory: fallbackFactory,
            defaultThemeId,
            showStatusBar,
            defaultActiveGroupId,
          });
          if (restored) {
            return {
              ...restored,
              edgeDrawerSlots: restored.edgeDrawerSlots ?? initialEdgeDrawers,
            };
          }
        }
      } catch {
        // Ignore storage read errors
      }
    }

    return {
      themeId: defaultThemeId,
      edgeBars: {
        left: showLeftEdgeBar,
        right: showRightEdgeBar,
      },
      edgeDrawerSlots: initialEdgeDrawers,
      statusBarVisible: showStatusBar,
      activeGroupId: defaultActiveGroupId,
      maximizedGroupId: null,
      rootGrid,
      floatingGroups: [],
      runtimeViews: {},
      version: versionStr,
    };
  }

  public subscribe(listener: RedDokiaStoreListener): () => void {
    this.#listeners.add(listener);
    return () => {
      this.#listeners.delete(listener);
    };
  }

  public notify(): void {
    for (const listener of this.#listeners) {
      listener();
    }
  }

  public setOpenCommandPaletteHook(cb: () => void): void {
    this.#onOpenCommandPaletteHook = cb;
  }

  public updateOptions(nextOptions: Partial<RedDokiaOptions>): void {
    const prev = this.options;
    this.options = { ...prev, ...nextOptions };

    let shouldNotify = false;

    if (
      nextOptions.defaultThemeId !== undefined &&
      nextOptions.defaultThemeId !== prev.defaultThemeId &&
      nextOptions.defaultThemeId !== this.layoutState.themeId
    ) {
      this.layoutState = {
        ...this.layoutState,
        themeId: nextOptions.defaultThemeId,
      };
      shouldNotify = true;
    }

    if (
      nextOptions.layout !== prev.layout ||
      nextOptions.responsiveCollapse !== prev.responsiveCollapse
    ) {
      const nextLeft = this.isLeftEdgeBarEnabled(this.layoutState.rootGrid);
      const nextRight = this.isRightEdgeBarEnabled(this.layoutState.rootGrid);
      const nextStatusBar = this.isStatusBarEnabled(this.options);
      this.layoutState = {
        ...this.layoutState,
        edgeBars: {
          left: nextLeft,
          right: nextRight,
        },
        statusBarVisible: nextStatusBar,
      };
      shouldNotify = true;
    }

    if (
      nextOptions.views !== prev.views ||
      nextOptions.layout !== prev.layout ||
      nextOptions.customTheme !== prev.customTheme ||
      nextOptions.themes !== prev.themes ||
      nextOptions.locale !== prev.locale ||
      nextOptions.localeStrings !== prev.localeStrings ||
      nextOptions.showGroupHeaderActions !== prev.showGroupHeaderActions ||
      nextOptions.className !== prev.className ||
      nextOptions.style !== prev.style ||
      nextOptions.presets !== prev.presets ||
      nextOptions.commands !== prev.commands ||
      nextOptions.renderTab !== prev.renderTab ||
      nextOptions.renderGroupHeaderActions !== prev.renderGroupHeaderActions ||
      nextOptions.renderEmptyContents !== prev.renderEmptyContents
    ) {
      shouldNotify = true;
    }

    if (shouldNotify) {
      this.#syncEverMountedViews();
      this.notify();
    }
  }

  public getActiveLocale(): RedDokiaLocale {
    return this.localeOverride ?? this.options.locale ?? 'en';
  }

  public getLocaleStrings(): RedDokiaLocaleStrings {
    return resolveRedDokiaLocale(
      this.getActiveLocale(),
      this.options.localeStrings
    );
  }

  public getThemes(): RedDokiaTheme[] {
    const { themes } = this.options;
    if (themes) {
      if (Array.isArray(themes)) {
        if (themes.length > 0) return themes;
      } else {
        const merged = { ...REDDOKIA_THEMES, ...themes };
        return Object.values(merged);
      }
    }
    return Object.values(REDDOKIA_THEMES);
  }

  public getActiveTheme(): RedDokiaTheme {
    const themes = this.getThemes();
    const { themeId } = this.layoutState;
    const { customTheme } = this.options;
    const base =
      themes.find((t) => t.id === themeId) ||
      REDDOKIA_THEMES[themeId] ||
      themes[0] ||
      REDDOKIA_THEMES.dark;
    if (customTheme) {
      return { ...base, ...customTheme };
    }
    return base;
  }

  public getViewsMap(): Map<string, RedDokiaViewSchema> {
    const map = new Map<string, RedDokiaViewSchema>();
    const list = this.getNormalizedViewsList();
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      map.set(v.id, v);
    }
    for (const [id, spec] of this.dynamicRegisteredSpecs.entries()) {
      const existing = map.get(id);
      map.set(id, existing ? { ...existing, ...spec } : spec);
    }
    const runtimePatchMap = this.layoutState.runtimeViews || {};
    for (const [id, patch] of Object.entries(runtimePatchMap)) {
      const base =
        map.get(id) ||
        (patch.templateId ? map.get(patch.templateId) : undefined);
      const cleanPatch: Record<string, unknown> = {};
      for (const [k, val] of Object.entries(patch)) {
        if (val !== undefined) {
          cleanPatch[k] = val;
        }
      }
      if (base) {
        map.set(id, {
          ...base,
          ...(cleanPatch as Partial<RedDokiaViewSchema>),
          id,
          params:
            patch.params !== undefined
              ? { ...(base.params || {}), ...patch.params }
              : base.params,
        });
      } else {
        map.set(id, {
          id,
          title: patch.title || id,
          ...(cleanPatch as Partial<RedDokiaViewSchema>),
        });
      }
    }
    return map;
  }

  public getViewsRecord(): Record<string, RedDokiaViewSchema> {
    const out: Record<string, RedDokiaViewSchema> = {};
    for (const [k, v] of this.getViewsMap().entries()) {
      out[k] = v;
    }
    return out;
  }

  public getAllGroups(): GroupNode[] {
    return listAllGroupsInTree(this.layoutState.rootGrid);
  }

  public getEdgeGroups(): EdgeGroupsScanResult {
    return scanEdgeGroups(this.layoutState.rootGrid);
  }

  public getActiveGroup(): GroupNode | undefined {
    const allGroups = this.getAllGroups();
    return (
      allGroups.find((g) => g.id === this.layoutState.activeGroupId) ||
      allGroups[0]
    );
  }

  public getActiveFloatingGroup(): RedDokiaFloatingGroup | null {
    return (
      (this.layoutState.floatingGroups || []).find(
        (fg) => fg.id === this.layoutState.activeGroupId
      ) || null
    );
  }

  public getActiveViewId(): string | null {
    const activeFl = this.getActiveFloatingGroup();
    if (activeFl) {
      return activeFl.activeViewId || activeFl.views[0] || null;
    }
    const activeGrp = this.getActiveGroup();
    return activeGrp?.activeViewId || null;
  }

  public solveGeometry(): SolvedGeometry {
    const { islandGap } = this.getActiveTheme();
    const viewsRec = this.getViewsRecord();
    const {
      rootGrid,
      maximizedGroupId,
      floatingGroups,
      edgeDrawerSlots,
    } = this.layoutState;
    const { width, height } = this.containerSize;
    const overrideSlots = Object.keys(this.drawerSizeOverrides) as EdgeSlot[];
    let gridToSolve = rootGrid;
    if (overrideSlots.length > 0) {
      gridToSolve = cloneLayoutTree(rootGrid);
      const applyOverrides = (node: LayoutNode) => {
        if (node.type === 'group') {
          const { edgeSlot } = node;
          if (edgeSlot && this.drawerSizeOverrides[edgeSlot] !== undefined) {
            const overridePx = this.drawerSizeOverrides[edgeSlot]!;
            node.size = overridePx;
            node.cachedSize = overridePx;
          }
        } else {
          for (let i = 0; i < node.children.length; i++) {
            applyOverrides(node.children[i]);
          }
        }
      };
      applyOverrides(gridToSolve);
    }
    return solveLayoutGeometry(
      gridToSolve,
      {
        top: 0,
        left: 0,
        width,
        height,
      },
      this.#geometryBuffer,
      maximizedGroupId,
      islandGap,
      floatingGroups || [],
      edgeDrawerSlots,
      viewsRec
    );
  }

  public activateGroup(groupId: string): void {
    this.setLayoutState(
      (prev) => {
        const clickedGrp = findGroupByIdInTree(prev.rootGrid, groupId);
        const resolvedGroupId = clickedGrp ? clickedGrp.id : groupId;
        const isClickedDrawer = Boolean(
          clickedGrp?.edgeSlot && prev.edgeDrawerSlots?.[clickedGrp.edgeSlot]
        );
        let nextRoot = prev.rootGrid;

        if (!isClickedDrawer && prev.edgeDrawerSlots) {
          let collapsedAnyDrawer = false;
          const clone = cloneLayoutTree(prev.rootGrid);
          const collapseOpenDrawers = (node: LayoutNode) => {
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
          };
          collapseOpenDrawers(clone);
          if (collapsedAnyDrawer) {
            nextRoot = clone;
          }
        }

        if (prev.activeGroupId === resolvedGroupId && nextRoot === prev.rootGrid) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: resolvedGroupId,
          rootGrid: nextRoot,
        };
      },
      { recordHistory: false }
    );
  }

  #syncEverMountedViews(): void {
    const viewsMap = this.getViewsMap();
    for (const [id, spec] of viewsMap.entries()) {
      if (spec.eagerMount) {
        this.everMountedViewIds.add(id);
      }
    }
    const allGroups = this.getAllGroups();
    for (let i = 0; i < allGroups.length; i++) {
      const grp = allGroups[i];
      if (!grp.collapsed && grp.activeViewId) {
        this.everMountedViewIds.add(grp.activeViewId);
      }
    }
    const floating = this.layoutState.floatingGroups || [];
    for (let i = 0; i < floating.length; i++) {
      const fg = floating[i];
      const activeId = fg.activeViewId || fg.views[0];
      if (activeId) {
        this.everMountedViewIds.add(activeId);
      }
    }
    for (let i = 0; i < this.popoutWindows.length; i++) {
      const p = this.popoutWindows[i];
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      for (let j = 0; j < list.length; j++) {
        this.everMountedViewIds.add(list[j]);
      }
    }
  }

  #syncInitialMru(): void {
    const activeId = this.getActiveViewId();
    if (activeId && !this.mruViewIds.includes(activeId)) {
      this.mruViewIds = [activeId, ...this.mruViewIds].slice(0, 24);
    }
  }

  #recordMru(viewId: string | null): void {
    if (!viewId) return;
    if (this.mruViewIds[0] === viewId) return;
    this.mruViewIds = [
      viewId,
      ...this.mruViewIds.filter((id) => id !== viewId),
    ].slice(0, 24);
  }

  #getAllPopoutViewIds(): string[] {
    const out: string[] = [];
    for (let i = 0; i < this.popoutWindows.length; i++) {
      const p = this.popoutWindows[i];
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      for (let j = 0; j < list.length; j++) {
        out.push(list[j]);
      }
    }
    return out;
  }

  #pruneEvictedDynamicViews(
    nextTree: SplitNode,
    currentRuntimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined,
    nextFloating: RedDokiaFloatingGroup[] | undefined
  ): Record<string, RedDokiaViewMetadataPatch> | undefined {
    const baseViews = this.getBaseViewsRecord();
    const popoutIds = this.#getAllPopoutViewIds();
    const nextRuntime = pruneClosedDynamicViews(
      nextTree,
      currentRuntimeViews,
      nextFloating,
      baseViews,
      (evictedId) => {
        this.dynamicRegisteredSpecs.delete(evictedId);
        this.everMountedViewIds.delete(evictedId);
      },
      popoutIds
    );

    const mountedIds = new Set<string>(popoutIds);
    const collectMounted = (node: LayoutNode) => {
      if (node.type === 'group') {
        for (let i = 0; i < node.views.length; i++) {
          mountedIds.add(node.views[i]);
        }
      } else {
        for (let i = 0; i < node.children.length; i++) {
          collectMounted(node.children[i]);
        }
      }
    };
    collectMounted(nextTree);
    if (nextFloating) {
      for (let i = 0; i < nextFloating.length; i++) {
        for (let j = 0; j < nextFloating[i].views.length; j++) {
          mountedIds.add(nextFloating[i].views[j]);
        }
      }
    }
    for (const dynId of Array.from(this.dynamicRegisteredSpecs.keys())) {
      if (!baseViews[dynId] && !mountedIds.has(dynId) && this.everMountedViewIds.has(dynId)) {
        this.dynamicRegisteredSpecs.delete(dynId);
        this.everMountedViewIds.delete(dynId);
      }
    }
    return nextRuntime;
  }

  #persistStateIfNeeded(state: RedDokiaLayoutState): void {
    if (!this.options.storageKey || typeof localStorage === 'undefined') return;
    try {
      const json = createSerializedSnapshotJson(
        state,
        this.options.storageVersion !== undefined
          ? String(this.options.storageVersion)
          : '1',
        this.#getAllPopoutViewIds(),
        this.getFallbackTreeFactory()
      );
      localStorage.setItem(this.options.storageKey, json);
    } catch {
      // Ignore storage quota errors
    }
  }

  public setLayoutState(
    updater:
      | RedDokiaLayoutState
      | ((prev: RedDokiaLayoutState) => RedDokiaLayoutState),
    options?: { recordHistory?: boolean }
  ): void {
    const recordHistory = options?.recordHistory ?? true;
    const prev = this.layoutState;
    const next = typeof updater === 'function' ? updater(prev) : updater;
    if (next === prev) return;

    if (recordHistory && isStructuralLayoutChange(prev, next)) {
      this.history.push(prev);
    }

    this.layoutState = next;
    this.popoutWindows = reconcilePopoutWindowsWithLayout(
      this.popoutWindows,
      next,
      this.mruViewIds
    );
    this.#syncEverMountedViews();
    this.#recordMru(this.getActiveViewId());
    this.#persistStateIfNeeded(next);

    this.notify();
    this.options.onLayoutChange?.(next);
  }

  public setPopoutWindows(
    updater:
      | RedDokiaPopoutWindow[]
      | ((prev: RedDokiaPopoutWindow[]) => RedDokiaPopoutWindow[])
  ): void {
    const next =
      typeof updater === 'function' ? updater(this.popoutWindows) : updater;
    if (next === this.popoutWindows) return;
    this.popoutWindows = next;
    this.#syncEverMountedViews();
    this.#persistStateIfNeeded(this.layoutState);
    this.notify();
  }

  public setContainerSize(width: number, height: number): void {
    if (
      width <= 0 ||
      height <= 0 ||
      (this.containerSize.width === width &&
        this.containerSize.height === height)
    ) {
      return;
    }
    this.containerSize = { width, height };

    const { nextAutoCollapsed, changed, nextRoot } = evaluateResponsiveCollapse(
      this.layoutState.rootGrid,
      width,
      height,
      this.options.responsiveCollapse,
      this.#autoCollapsedTargets
    );
    this.#autoCollapsedTargets = nextAutoCollapsed;
    if (changed) {
      this.layoutState = {
        ...this.layoutState,
        rootGrid: nextRoot,
      };
      this.#syncEverMountedViews();
      this.options.onLayoutChange?.(this.layoutState);
    }
    this.notify();
  }

  public triggerToast(msg: string): void {
    this.toastMessage = msg;
    if (this.#toastTimer) {
      clearTimeout(this.#toastTimer);
    }
    this.#toastTimer = setTimeout(() => {
      this.toastMessage = null;
      this.#toastTimer = null;
      this.notify();
    }, 2200);
    this.notify();
  }

  public getProtectedViewIdsSet(): Set<string> {
    const set = new Set<string>();
    for (const [id, spec] of this.getViewsMap().entries()) {
      if (spec.pinned || spec.closable === false) {
        set.add(id);
      }
    }
    return set;
  }

  public getPinnedViewIdsSet(): Set<string> {
    const set = new Set<string>();
    for (const [id, spec] of this.getViewsMap().entries()) {
      if (spec.pinned) {
        set.add(id);
      }
    }
    return set;
  }

  public requestCloseView(viewId: string): void {
    const viewsMap = this.getViewsMap();
    const spec = viewsMap.get(viewId);
    if (spec?.closable === false || spec?.pinned) return;

    const executeClose = () => {
      this.setLayoutState((prev) => {
        const floatingGroups = prev.floatingGroups || [];
        const hostFloating = floatingGroups.find((fg) =>
          fg.views.includes(viewId)
        );
        let nextFloating = floatingGroups;
        let nextTree = prev.rootGrid;

        if (hostFloating) {
          const remaining = hostFloating.views.filter((v) => v !== viewId);
          nextFloating =
            remaining.length === 0
              ? floatingGroups.filter((fg) => fg.id !== hostFloating.id)
              : floatingGroups.map((fg) =>
                  fg.id === hostFloating.id
                    ? {
                        ...fg,
                        views: remaining,
                        activeViewId:
                          fg.activeViewId === viewId
                            ? remaining[remaining.length - 1] || null
                            : fg.activeViewId,
                      }
                    : fg
                );
        } else {
          const hostGrp = findGroupOfViewInTree(prev.rootGrid, viewId);
          const isLeftEdgeSlot =
            hostGrp?.edgeSlot === 'left-top' ||
            hostGrp?.edgeSlot === 'left-bottom' ||
            hostGrp?.edgeSlot === 'bottom-left';
          const isRightEdgeSlot =
            hostGrp?.edgeSlot === 'right-top' ||
            hostGrp?.edgeSlot === 'right-bottom' ||
            hostGrp?.edgeSlot === 'bottom-right';
          const isProtectedByEdgeBar =
            (isLeftEdgeSlot && prev.edgeBars.left) ||
            (isRightEdgeSlot && prev.edgeBars.right);

          if (
            hostGrp &&
            isProtectedByEdgeBar &&
            hostGrp.views.length === 1 &&
            hostGrp.views[0] === viewId
          ) {
            nextTree = hostGrp.collapsed
              ? prev.rootGrid
              : toggleNodeCollapseInTree(prev.rootGrid, hostGrp.id);
          } else {
            nextTree = closeViewByIdInTree(
              prev.rootGrid,
              viewId,
              createFallbackContentsTree,
              this.mruViewIds,
              this.getProtectedViewIdsSet()
            );
          }
        }

        const nextRuntimeViews = this.#pruneEvictedDynamicViews(
          nextTree,
          prev.runtimeViews,
          nextFloating
        );

        return {
          ...prev,
          rootGrid: nextTree,
          floatingGroups: nextFloating,
          runtimeViews: nextRuntimeViews,
        };
      });
    };

    const beforeCloseGuard = this.options.onBeforeCloseView;
    if (!beforeCloseGuard) {
      executeClose();
      return;
    }

    try {
      const res = beforeCloseGuard(viewId, spec);
      if (res && typeof (res as Promise<boolean>).then === 'function') {
        (res as Promise<boolean>)
          .then((allowed) => {
            if (allowed !== false) executeClose();
          })
          .catch(() => {});
      } else if (res !== false) {
        executeClose();
      }
    } catch {
      // Aborted
    }
  }

  public toggleEdgeSlot(slot: EdgeSlot): void {
    const side: AutoCollapseTarget = slot.startsWith('bottom')
      ? 'bottom'
      : slot.startsWith('left')
        ? 'left'
        : 'right';
    this.#autoCollapsedTargets.delete(side);
    this.setLayoutState((prev) => ({
      ...prev,
      rootGrid: toggleEdgeSlotInTree(prev.rootGrid, slot),
    }));
  }

  public activateTabInEdgeSlot(slot: EdgeSlot, viewId: string): void {
    const side: AutoCollapseTarget = slot.startsWith('bottom')
      ? 'bottom'
      : slot.startsWith('left')
        ? 'left'
        : 'right';
    this.#autoCollapsedTargets.delete(side);
    const edgeGroups = this.getEdgeGroups();
    const map: Record<EdgeSlot, GroupNode | null> = {
      'left-top': edgeGroups.leftTopEdgeBar,
      'left-bottom': edgeGroups.leftBottomEdgeBar,
      'right-top': edgeGroups.rightTopEdgeBar,
      'right-bottom': edgeGroups.rightBottomEdgeBar,
      'bottom-left': edgeGroups.bottomLeftEdgeBar,
      'bottom-right': edgeGroups.bottomRightEdgeBar,
    };
    const target = map[slot];
    if (!target) return;

    this.setLayoutState((prev) => {
      let nextTree = activateOrToggleEdgeViewInTree(
        prev.rootGrid,
        target.id,
        viewId
      );
      const updatedTarget = findGroupByIdInTree(nextTree, target.id);
      const nowOpen = Boolean(updatedTarget && !updatedTarget.collapsed);

      if (nowOpen && prev.edgeDrawerSlots?.[slot]) {
        const siblingSlot: EdgeSlot =
          slot === 'left-top'
            ? 'left-bottom'
            : slot === 'left-bottom'
              ? 'left-top'
              : slot === 'right-top'
                ? 'right-bottom'
                : slot === 'right-bottom'
                  ? 'right-top'
                  : slot === 'bottom-left'
                    ? 'bottom-right'
                    : 'bottom-left';
        const siblingGroup = map[siblingSlot];
        if (
          siblingGroup &&
          !siblingGroup.collapsed &&
          prev.edgeDrawerSlots?.[siblingSlot]
        ) {
          nextTree = setGroupCollapsedInTree(nextTree, siblingGroup.id, true);
        }
      }
      return {
        ...prev,
        activeGroupId: nowOpen ? target.id : prev.activeGroupId,
        rootGrid: nextTree,
      };
    });
  }

  public toggleEdgeSlotDrawerMode(slot: EdgeSlot): void {
    this.setLayoutState((prev) => {
      const current = Boolean(prev.edgeDrawerSlots?.[slot]);
      const nextDrawer = !current;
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
        edgeDrawerSlots: {
          ...(prev.edgeDrawerSlots || {}),
          [slot]: nextDrawer,
        },
        rootGrid: clone,
      };
    });
  }

  public toggleSidePanel(side: 'left' | 'right' | 'bottom'): void {
    this.#autoCollapsedTargets.delete(side);
    const {
      leftCol,
      leftTopEdgeBar,
      leftBottomEdgeBar,
      rightCol,
      rightTopEdgeBar,
      rightBottomEdgeBar,
      bottomRow,
      bottomLeftEdgeBar,
      bottomRightEdgeBar,
    } = this.getEdgeGroups();
    if (side === 'left') {
      const targetNode = leftCol || leftTopEdgeBar || leftBottomEdgeBar;
      if (targetNode) {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetNode.id),
        }));
      }
    } else if (side === 'right') {
      const targetNode = rightCol || rightTopEdgeBar || rightBottomEdgeBar;
      if (targetNode) {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetNode.id),
        }));
      }
    } else {
      const targetNode = bottomRow || bottomLeftEdgeBar || bottomRightEdgeBar;
      if (targetNode) {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetNode.id),
        }));
      }
    }
  }

  public toggleMaximizeGroup(groupId?: string): void {
    const rawId = groupId || this.layoutState.activeGroupId;
    const isFloatingTarget = (this.layoutState.floatingGroups || []).some(
      (fg) => fg.id === rawId
    );
    if (isFloatingTarget) {
      this.controller.toggleFloatingMaximize(rawId);
      return;
    }
    const resolvedGrp = findGroupByIdInTree(this.layoutState.rootGrid, rawId);
    const targetId = resolvedGrp ? resolvedGrp.id : rawId;
    this.setLayoutState((prev) => ({
      ...prev,
      activeGroupId: targetId,
      maximizedGroupId: prev.maximizedGroupId === targetId ? null : targetId,
    }));
  }

  public equalizeMainGridSplits(): void {
    this.setLayoutState((prev) => ({
      ...prev,
      rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, prev.rootGrid.id),
    }));
  }

  public resetLayout(): void {
    const localeStrings = this.getLocaleStrings();

    this.setLayoutState((prev) => {
      const rootGrid = resolveInitialLayoutTree(
        this.options.layout,
        this.options.views
      );
      const initialEdgeDrawers = extractEdgeDrawerSlotsFromTree(rootGrid);
      const showLeftEdgeBar = this.isLeftEdgeBarEnabled(rootGrid);
      const showRightEdgeBar = this.isRightEdgeBarEnabled(rootGrid);
      const showStatusBar = this.isStatusBarEnabled(this.options);
      const all = listAllGroupsInTree(rootGrid);
      const contents =
        all.find((g) => g.isContentsRootGroup || g.role === 'document') || all[0];
      this.#pruneEvictedDynamicViews(rootGrid, prev.runtimeViews, []);
      return {
        ...prev,
        edgeBars: {
          left: showLeftEdgeBar,
          right: showRightEdgeBar,
        },
        edgeDrawerSlots: initialEdgeDrawers,
        statusBarVisible: showStatusBar,
        activeGroupId:
          this.options.defaultActiveGroupId || contents?.id || 'group-editor-1',
        maximizedGroupId: null,
        rootGrid,
        floatingGroups: [],
        runtimeViews: {},
      };
    });
    this.setPopoutWindows([]);
    this.drawerSizeOverrides = {};
    this.activePresetId = null;
    this.triggerToast(localeStrings.toastLayoutReset);
  }

  public applyPreset(presetId: string): void {
    const preset = this.options.presets?.find((p) => p.id === presetId);
    if (!preset) return;
    const schema =
      typeof preset.layout === 'function' ? preset.layout() : preset.layout;
    if (!schema) return;
    const localeStrings = this.getLocaleStrings();
    this.activePresetId = presetId;
    this.setLayoutState((prev) => {
      const rootGrid = compileLayoutSchema(schema);
      const presetEdgeDrawers = extractEdgeDrawerSlotsFromTree(rootGrid);
      const showLeftEdgeBar = this.isLeftEdgeBarEnabled(rootGrid);
      const showRightEdgeBar = this.isRightEdgeBarEnabled(rootGrid);
      const showStatusBar = this.isStatusBarEnabled(this.options);
      const all = listAllGroupsInTree(rootGrid);
      const contents =
        all.find((g) => g.isContentsRootGroup || g.role === 'document') || all[0];
      return {
        ...prev,
        themeId: preset.themeId || prev.themeId,
        edgeBars: {
          left: showLeftEdgeBar,
          right: showRightEdgeBar,
        },
        edgeDrawerSlots: presetEdgeDrawers,
        statusBarVisible: showStatusBar,
        activeGroupId: contents?.id || prev.activeGroupId,
        maximizedGroupId: null,
        rootGrid,
        floatingGroups: [],
      };
    });
    this.triggerToast(
      `${localeStrings.toastPresetApplied || '프리셋 적용:'} ${preset.label}`
    );
  }

  public commitTabRename(): void {
    if (!this.renamingTab) return;
    const { viewId, value } = this.renamingTab;
    const trimmed = value.trim();
    this.renamingTab = null;
    if (trimmed.length > 0) {
      this.controller.renameView(viewId, trimmed);
    } else {
      this.notify();
    }
  }

  public splitGroupWithOptionalDuplicate(
    sourceGroupId: string,
    viewId: string,
    zone: 'left' | 'right' | 'top' | 'bottom'
  ): void {
    const grp = findGroupByIdInTree(this.layoutState.rootGrid, sourceGroupId);
    if (!grp || grp.locked) return;
    const direction: LayoutOrientation =
      zone === 'left' || zone === 'right' ? 'horizontal' : 'vertical';

    if (grp.views.length <= 1) {
      const soleViewId = grp.views[0] || viewId;
      const soleSpec = this.getViewsMap().get(soleViewId);

      if (this.options.onDuplicateView) {
        const dupResult = this.options.onDuplicateView(
          soleViewId,
          sourceGroupId,
          direction
        );
        if (dupResult === null) return;
        if (dupResult) {
          const dupSpec: RedDokiaViewSchema =
            typeof dupResult === 'string'
              ? {
                  ...(soleSpec || {
                    id: dupResult,
                    title: dupResult,
                  }),
                  id: dupResult,
                  templateId: soleSpec?.templateId || soleViewId,
                }
              : {
                  ...(soleSpec || {}),
                  ...dupResult,
                  templateId:
                    dupResult.templateId || soleSpec?.templateId || soleViewId,
                };
          this.dynamicRegisteredSpecs.set(dupSpec.id, dupSpec);
          this.setLayoutState((prev) => {
            const docked = dockViewToTargetInTree(
              prev.rootGrid,
              dupSpec.id,
              sourceGroupId,
              zone,
              dupSpec.defaultRole || soleSpec?.defaultRole || 'document',
              this.getFallbackTreeFactory()
            );
            return {
              ...prev,
              activeGroupId: docked.activeGroupId,
              maximizedGroupId: null,
              rootGrid: docked.rootGrid,
              runtimeViews: {
                ...(prev.runtimeViews || {}),
                [dupSpec.id]: {
                  templateId:
                    dupSpec.templateId || soleSpec?.templateId || soleViewId,
                  title: dupSpec.title,
                  icon: dupSpec.icon,
                  badge: dupSpec.badge,
                  closable: dupSpec.closable,
                  dirty: dupSpec.dirty,
                  pinned: dupSpec.pinned,
                  renamable: dupSpec.renamable,
                  preview: dupSpec.preview,
                  params: dupSpec.params,
                },
              },
            };
          });
          return;
        }
      }

      if (!soleSpec) return;
      const dupId = `${soleViewId}__split_${Date.now().toString(36).slice(-4)}`;
      const templateId = soleSpec.templateId || soleViewId;
      const autoDupSpec: RedDokiaViewSchema = {
        ...soleSpec,
        id: dupId,
        templateId,
        title: `${soleSpec.title || soleViewId} (Split)`,
        closable: true,
      };
      this.dynamicRegisteredSpecs.set(dupId, autoDupSpec);
      this.setLayoutState((prev) => {
        const docked = dockViewToTargetInTree(
          prev.rootGrid,
          dupId,
          sourceGroupId,
          zone,
          autoDupSpec.defaultRole || grp.role || 'document',
          this.getFallbackTreeFactory()
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId,
          maximizedGroupId: null,
          rootGrid: docked.rootGrid,
          runtimeViews: {
            ...(prev.runtimeViews || {}),
            [dupId]: {
              templateId,
              title: autoDupSpec.title,
              icon: autoDupSpec.icon,
              badge: autoDupSpec.badge,
              closable: true,
              dirty: autoDupSpec.dirty,
              pinned: autoDupSpec.pinned,
              renamable: autoDupSpec.renamable,
              preview: autoDupSpec.preview,
              params: autoDupSpec.params,
            },
          },
        };
      });
      return;
    }

    const spec = this.getViewsMap().get(viewId);
    this.setLayoutState((prev) => {
      const docked = dockViewToTargetInTree(
        prev.rootGrid,
        viewId,
        sourceGroupId,
        zone,
        spec?.defaultRole || grp.role || 'document',
        this.getFallbackTreeFactory()
      );
      return {
        ...prev,
        activeGroupId: docked.activeGroupId,
        maximizedGroupId: null,
        rootGrid: docked.rootGrid,
      };
    });
  }

  public floatView(
    viewId: string,
    rect?: Partial<Rect>,
    silent?: boolean
  ): void {
    const viewsMap = this.getViewsMap();
    const spec = viewsMap.get(viewId);
    if (!spec) return;
    const localeStrings = this.getLocaleStrings();

    this.setPopoutWindows((prev) =>
      removeViewFromPopoutWindows(prev, viewId, this.mruViewIds)
    );
    this.setLayoutState((prev) => {
      const existingFloats = prev.floatingGroups || [];
      const alreadyFloating = existingFloats.find((fg) =>
        fg.views.includes(viewId)
      );
      if (alreadyFloating) {
        const nextFloats = existingFloats.map((fg) =>
          fg.id === alreadyFloating.id
            ? {
                ...fg,
                activeViewId: viewId,
                left: rect?.left ?? fg.left,
                top: rect?.top ?? fg.top,
                width: rect?.width ?? fg.width,
                height: rect?.height ?? fg.height,
              }
            : fg
        );
        return {
          ...prev,
          activeGroupId: alreadyFloating.id,
          floatingGroups: normalizeFloatingZOrders(
            nextFloats,
            alreadyFloating.id
          ),
        };
      }

      const nextTree = closeViewByIdInTree(
        prev.rootGrid,
        viewId,
        createFallbackContentsTree,
        this.mruViewIds,
        this.getProtectedViewIdsSet()
      );
      const maxZ = existingFloats.reduce(
        (m, f) => Math.max(m, f.zOrder || 0),
        0
      );
      const offsetIdx = existingFloats.length % 5;
      const w = Math.max(spec.minWidth || 260, rect?.width ?? 420);
      const h = Math.max(spec.minHeight || 180, rect?.height ?? 300);
      const defaultLeft = Math.max(
        24,
        Math.round((this.containerSize.width - w) / 2) + offsetIdx * 24
      );
      const defaultTop = Math.max(
        24,
        Math.round((this.containerSize.height - h) / 2) + offsetIdx * 24
      );

      const newFloat: RedDokiaFloatingGroup = {
        id: `float_${viewId}_${Date.now().toString(36)}`,
        left: rect?.left ?? defaultLeft,
        top: rect?.top ?? defaultTop,
        width: w,
        height: h,
        views: [viewId],
        activeViewId: viewId,
        zOrder: maxZ + 1,
        collapsed: false,
        maximized: false,
      };

      return {
        ...prev,
        activeGroupId: newFloat.id,
        rootGrid: nextTree,
        floatingGroups: normalizeFloatingZOrders(
          [...existingFloats, newFloat],
          newFloat.id
        ),
      };
    });

    if (!silent) {
      this.triggerToast(
        `${localeStrings.toastTabFloated || '플로팅 창 분리:'} ${spec.title}`
      );
    }
  }

  public floatGroup(groupId: string, rect?: Partial<Rect>): void {
    const grp = findGroupByIdInTree(this.layoutState.rootGrid, groupId);
    if (!grp || grp.locked || grp.views.length === 0) return;
    const localeStrings = this.getLocaleStrings();
    const viewsToMove = [...grp.views];

    for (let i = 0; i < viewsToMove.length; i++) {
      const vid = viewsToMove[i];
      this.setPopoutWindows((prev) =>
        removeViewFromPopoutWindows(prev, vid, this.mruViewIds)
      );
    }

    this.setLayoutState((prev) => {
      const extracted = extractGroupViewsForFloatingInTree(
        prev.rootGrid,
        groupId,
        createFallbackContentsTree
      );
      if (extracted.extractedViews.length === 0) return prev;

      const existingFloats = prev.floatingGroups || [];
      const maxZ = existingFloats.reduce(
        (m, f) => Math.max(m, f.zOrder || 0),
        0
      );
      const offsetIdx = existingFloats.length % 5;
      const w = rect?.width ?? 460;
      const h = rect?.height ?? 320;
      const defaultLeft = Math.max(
        24,
        Math.round((this.containerSize.width - w) / 2) + offsetIdx * 24
      );
      const defaultTop = Math.max(
        24,
        Math.round((this.containerSize.height - h) / 2) + offsetIdx * 24
      );

      const newFloat: RedDokiaFloatingGroup = {
        id: `float_grp_${groupId}_${Date.now().toString(36)}`,
        left: rect?.left ?? defaultLeft,
        top: rect?.top ?? defaultTop,
        width: w,
        height: h,
        views: extracted.extractedViews,
        activeViewId: extracted.extractedActiveViewId,
        zOrder: maxZ + 1,
        collapsed: false,
        maximized: false,
      };

      return {
        ...prev,
        activeGroupId: newFloat.id,
        maximizedGroupId:
          prev.maximizedGroupId === groupId ? null : prev.maximizedGroupId,
        rootGrid: extracted.rootGrid,
        floatingGroups: normalizeFloatingZOrders(
          [...existingFloats, newFloat],
          newFloat.id
        ),
      };
    });

    this.triggerToast(
      `${localeStrings.toastGroupFloated || '그룹 플로팅 분리'} (${viewsToMove.length})`
    );
  }

  public redockFloatingView(viewId: string, targetGroupId?: string): void {
    this.setLayoutState((prev) => {
      const floats = prev.floatingGroups || [];
      const host = floats.find((fg) => fg.views.includes(viewId));
      const nextFloats = !host
        ? floats
        : host.views.length <= 1
          ? floats.filter((fg) => fg.id !== host.id)
          : floats.map((fg) => {
              if (fg.id !== host.id) return fg;
              const rem = fg.views.filter((v) => v !== viewId);
              return {
                ...fg,
                views: rem,
                activeViewId:
                  fg.activeViewId === viewId ? rem[0] || null : fg.activeViewId,
              };
            });

      const opened = openViewInDocumentGroupInTree(
        prev.rootGrid,
        viewId,
        this.getFallbackTreeFactory(),
        targetGroupId || prev.activeGroupId
      );

      return {
        ...prev,
        activeGroupId: opened.activeGroupId || prev.activeGroupId,
        rootGrid: opened.rootGrid,
        floatingGroups: nextFloats,
      };
    });
  }

  public redockFloatingGroup(
    floatingGroupId: string,
    targetGroupId?: string
  ): void {
    const floatGrp = (this.layoutState.floatingGroups || []).find(
      (fg) => fg.id === floatingGroupId
    );
    if (!floatGrp) return;

    this.setLayoutState((prev) => {
      const nextFloats = (prev.floatingGroups || []).filter(
        (fg) => fg.id !== floatingGroupId
      );

      let nextTree = prev.rootGrid;
      let destGroupId = targetGroupId || prev.activeGroupId;
      for (let i = 0; i < floatGrp.views.length; i++) {
        const opened = openViewInDocumentGroupInTree(
          nextTree,
          floatGrp.views[i],
          this.getFallbackTreeFactory(),
          destGroupId
        );
        nextTree = opened.rootGrid;
        if (opened.activeGroupId) destGroupId = opened.activeGroupId;
      }
      if (floatGrp.activeViewId) {
        nextTree = activateViewInGroupInTree(
          nextTree,
          floatGrp.activeViewId,
          destGroupId
        );
      }
      return {
        ...prev,
        activeGroupId: destGroupId,
        rootGrid: nextTree,
        floatingGroups: nextFloats,
      };
    });
  }

  public popoutView(
    viewId: string,
    size?: { width?: number; height?: number }
  ): void {
    const viewsMap = this.getViewsMap();
    const spec = viewsMap.get(viewId);
    if (!spec) return;
    const localeStrings = this.getLocaleStrings();

    this.setPopoutWindows((prev) => {
      const cleaned = removeViewFromPopoutWindows(
        prev,
        viewId,
        this.mruViewIds
      );
      return [
        ...cleaned,
        {
          id: `popout_${viewId}_${Date.now().toString(36)}`,
          viewId,
          views: [viewId],
          width: size?.width ?? 760,
          height: size?.height ?? 540,
        },
      ];
    });

    this.setLayoutState((prev) => {
      const floats = prev.floatingGroups || [];
      const hostFl = floats.find((fg) => fg.views.includes(viewId));
      const nextFloats = !hostFl
        ? floats
        : hostFl.views.length <= 1
          ? floats.filter((fg) => fg.id !== hostFl.id)
          : floats.map((fg) => {
              if (fg.id !== hostFl.id) return fg;
              const rem = fg.views.filter((v) => v !== viewId);
              return {
                ...fg,
                views: rem,
                activeViewId:
                  fg.activeViewId === viewId ? rem[0] || null : fg.activeViewId,
              };
            });

      return {
        ...prev,
        rootGrid: closeViewByIdInTree(
          prev.rootGrid,
          viewId,
          createFallbackContentsTree,
          this.mruViewIds,
          this.getProtectedViewIdsSet()
        ),
        floatingGroups: nextFloats,
      };
    });

    this.triggerToast(
      `${localeStrings.toastTabPoppedOut || '새 브라우저 창으로 분리:'} ${spec.title}`
    );
  }

  public popoutGroup(
    groupId: string,
    size?: { width?: number; height?: number }
  ): void {
    const localeStrings = this.getLocaleStrings();
    const floatGrp = (this.layoutState.floatingGroups || []).find(
      (fg) => fg.id === groupId
    );
    const gridGrp = findGroupByIdInTree(this.layoutState.rootGrid, groupId);

    const viewsList = floatGrp
      ? [...floatGrp.views]
      : gridGrp && !gridGrp.locked
        ? [...gridGrp.views]
        : [];
    if (viewsList.length === 0) return;

    const activeVid =
      (floatGrp ? floatGrp.activeViewId : gridGrp?.activeViewId) ||
      viewsList[0];

    this.setPopoutWindows((prev) => {
      let cleaned = prev;
      for (let i = 0; i < viewsList.length; i++) {
        cleaned = removeViewFromPopoutWindows(
          cleaned,
          viewsList[i],
          this.mruViewIds
        );
      }
      return [
        ...cleaned,
        {
          id: `popout_grp_${groupId}_${Date.now().toString(36)}`,
          viewId: activeVid,
          views: viewsList,
          width: size?.width ?? 820,
          height: size?.height ?? 580,
        },
      ];
    });

    this.setLayoutState((prev) => {
      if (floatGrp) {
        return {
          ...prev,
          floatingGroups: (prev.floatingGroups || []).filter(
            (fg) => fg.id !== groupId
          ),
        };
      }
      let nextTree = prev.rootGrid;
      const protectedSet = this.getProtectedViewIdsSet();
      for (let i = 0; i < viewsList.length; i++) {
        nextTree = closeViewByIdInTree(
          nextTree,
          viewsList[i],
          createFallbackContentsTree,
          this.mruViewIds,
          protectedSet
        );
      }
      return {
        ...prev,
        maximizedGroupId:
          prev.maximizedGroupId === groupId ? null : prev.maximizedGroupId,
        rootGrid: nextTree,
      };
    });

    this.triggerToast(
      `${localeStrings.toastGroupPoppedOut || '그룹 새 창 분리'} (${viewsList.length})`
    );
  }

  public recallPopoutView(viewId: string, targetGroupId?: string): void {
    const popEntry = this.popoutWindows.find((p) => {
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      return list.includes(viewId);
    });
    const viewsToRecall = popEntry
      ? popEntry.views && popEntry.views.length > 0
        ? popEntry.views
        : [popEntry.viewId]
      : [viewId];
    const activeToRestore = popEntry?.viewId || viewId;

    this.setPopoutWindows((prev) =>
      prev.filter((p) => p !== popEntry && p.viewId !== viewId)
    );

    this.setLayoutState((prev) => {
      let nextTree = prev.rootGrid;
      let destGroupId = targetGroupId || prev.activeGroupId;
      for (let i = 0; i < viewsToRecall.length; i++) {
        const opened = openViewInDocumentGroupInTree(
          nextTree,
          viewsToRecall[i],
          this.getFallbackTreeFactory(),
          destGroupId
        );
        nextTree = opened.rootGrid;
        if (opened.activeGroupId) destGroupId = opened.activeGroupId;
      }
      nextTree = activateViewInGroupInTree(
        nextTree,
        activeToRestore,
        destGroupId
      );
      return {
        ...prev,
        activeGroupId: destGroupId,
        rootGrid: nextTree,
      };
    });
  }

  public recallSingleViewFromPopout(viewId: string): void {
    this.setPopoutWindows((prev) =>
      removeViewFromPopoutWindows(prev, viewId, this.mruViewIds)
    );
    this.setLayoutState((prev) => {
      const opened = openViewInDocumentGroupInTree(
        prev.rootGrid,
        viewId,
        this.getFallbackTreeFactory(),
        prev.activeGroupId
      );
      return {
        ...prev,
        activeGroupId: opened.activeGroupId || prev.activeGroupId,
        rootGrid: opened.rootGrid,
      };
    });
  }

  public activatePopoutTab(popoutId: string, nextViewId: string): void {
    this.setPopoutWindows((prev) =>
      prev.map((p) =>
        (p.id || p.viewId) === popoutId ? { ...p, viewId: nextViewId } : p
      )
    );
  }

  #buildController(): RedDokiaController {
    return {
      openView: (
        viewId: string,
        targetGroupOrOptions?: string | RedDokiaOpenViewOptions
      ) => {
        const opts: RedDokiaOpenViewOptions =
          typeof targetGroupOrOptions === 'string'
            ? { targetGroupId: targetGroupOrOptions }
            : targetGroupOrOptions || {};
        const {
          component,
          targetGroupId,
          templateId,
          title,
          icon,
          badge,
          defaultRole,
          closable,
          dirty,
          pinned,
          renamable,
          preview,
          minWidth,
          maxWidth,
          minHeight,
          maxHeight,
          params,
        } = opts;

        if (component) {
          const existing = this.getViewsMap().get(viewId);
          this.dynamicRegisteredSpecs.set(viewId, {
            ...(existing || { id: viewId, title: title || viewId }),
            ...opts,
            id: viewId,
            title: title || existing?.title || viewId,
          });
        }

        const hasMetadataPatch =
          templateId !== undefined ||
          title !== undefined ||
          icon !== undefined ||
          badge !== undefined ||
          defaultRole !== undefined ||
          closable !== undefined ||
          dirty !== undefined ||
          pinned !== undefined ||
          renamable !== undefined ||
          preview !== undefined ||
          minWidth !== undefined ||
          maxWidth !== undefined ||
          minHeight !== undefined ||
          maxHeight !== undefined ||
          params !== undefined;

        this.setPopoutWindows((prev) =>
          removeViewFromPopoutWindows(prev, viewId, this.mruViewIds)
        );

        this.setLayoutState((prev) => {
          const nextRuntimeViews = { ...(prev.runtimeViews || {}) };
          if (hasMetadataPatch) {
            const currentPatch = nextRuntimeViews[viewId] || {};
            const patchToMerge: RedDokiaViewMetadataPatch = {};
            if (templateId !== undefined) patchToMerge.templateId = templateId;
            if (title !== undefined) patchToMerge.title = title;
            if (icon !== undefined) patchToMerge.icon = icon;
            if (badge !== undefined) patchToMerge.badge = badge;
            if (defaultRole !== undefined)
              patchToMerge.defaultRole = defaultRole;
            if (closable !== undefined) patchToMerge.closable = closable;
            if (dirty !== undefined) patchToMerge.dirty = dirty;
            if (pinned !== undefined) patchToMerge.pinned = pinned;
            if (renamable !== undefined) patchToMerge.renamable = renamable;
            if (preview !== undefined) patchToMerge.preview = preview;
            if (minWidth !== undefined) patchToMerge.minWidth = minWidth;
            if (maxWidth !== undefined) patchToMerge.maxWidth = maxWidth;
            if (minHeight !== undefined) patchToMerge.minHeight = minHeight;
            if (maxHeight !== undefined) patchToMerge.maxHeight = maxHeight;
            if (params !== undefined) patchToMerge.params = params;
            nextRuntimeViews[viewId] = { ...currentPatch, ...patchToMerge };
          }

          const floats = prev.floatingGroups || [];
          const existingFl = floats.find((fg) => fg.views.includes(viewId));
          if (existingFl && !targetGroupId) {
            const updatedFloats = floats.map((fg) =>
              fg.id === existingFl.id
                ? { ...fg, activeViewId: viewId, collapsed: false }
                : fg
            );
            return {
              ...prev,
              activeGroupId: existingFl.id,
              floatingGroups: normalizeFloatingZOrders(
                updatedFloats,
                existingFl.id
              ),
              runtimeViews: nextRuntimeViews,
            };
          }

          const viewsMap = this.getViewsMap();
          const previewSet = new Set<string>();
          if (preview) {
            for (const [vid, spec] of viewsMap.entries()) {
              const rt = nextRuntimeViews[vid] || spec;
              if (rt.preview && !rt.dirty && !rt.pinned) {
                previewSet.add(vid);
              }
            }
          }

          const opened = openViewInDocumentGroupInTree(
            prev.rootGrid,
            viewId,
            this.getFallbackTreeFactory(),
            targetGroupId || prev.activeGroupId,
            previewSet.size > 0 ? previewSet : undefined
          );
          let nextTree = opened.rootGrid;
          const destGrpId = opened.activeGroupId || prev.activeGroupId;

          if (pinned) {
            const pinnedSet = this.getPinnedViewIdsSet();
            pinnedSet.add(viewId);
            nextTree = reorderGroupViewInTree(
              nextTree,
              destGrpId,
              viewId,
              0,
              this.getFallbackTreeFactory(),
              pinnedSet
            );
          }

          return {
            ...prev,
            activeGroupId: destGrpId,
            rootGrid: nextTree,
            runtimeViews: nextRuntimeViews,
          };
        });
      },

      updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) => {
        this.setLayoutState(
          (prev) => {
            const existing = prev.runtimeViews?.[viewId] || {};
            const nextPatch: RedDokiaViewMetadataPatch = {
              ...existing,
              ...patch,
            };
            if (patch.dirty === true && existing.preview !== false) {
              nextPatch.preview = false;
            }
            let nextTree = prev.rootGrid;
            if (patch.pinned !== undefined) {
              const hostGrp = findGroupOfViewInTree(prev.rootGrid, viewId);
              if (hostGrp) {
                const pinnedSet = this.getPinnedViewIdsSet();
                if (patch.pinned) pinnedSet.add(viewId);
                else pinnedSet.delete(viewId);
                nextTree = reorderGroupViewInTree(
                  prev.rootGrid,
                  hostGrp.id,
                  viewId,
                  patch.pinned ? 0 : hostGrp.views.length,
                  this.getFallbackTreeFactory(),
                  pinnedSet
                );
              }
            }
            return {
              ...prev,
              rootGrid: nextTree,
              runtimeViews: {
                ...(prev.runtimeViews || {}),
                [viewId]: nextPatch,
              },
            };
          },
          { recordHistory: false }
        );
      },

      registerView: (spec, options) => {
        const {
          id,
          title,
          icon,
          badge,
          defaultRole,
          closable,
          dirty,
          pinned,
          renamable,
          preview,
          params,
        } = spec;
        this.dynamicRegisteredSpecs.set(id, spec);
        if (options?.open) {
          this.controller.openView(id, {
            targetGroupId: options.targetGroupId,
            title,
            icon,
            badge,
            defaultRole,
            closable,
            dirty,
            pinned,
            renamable,
            preview,
            params,
          });
        } else {
          this.#syncEverMountedViews();
          this.notify();
        }
      },

      togglePinView: (viewId: string) => {
        const currentSpec = this.getViewsMap().get(viewId);
        const nextPinned = !currentSpec?.pinned;
        this.controller.updateView(viewId, {
          pinned: nextPinned,
          ...(nextPinned ? { preview: false } : {}),
        });
      },

      setViewDirty: (viewId: string, dirty: boolean) => {
        this.controller.updateView(viewId, {
          dirty,
          ...(dirty ? { preview: false } : {}),
        });
      },

      renameView: (viewId: string, newTitle: string) => {
        const trimmed = newTitle.trim();
        if (!trimmed) return;
        this.controller.updateView(viewId, { title: trimmed });
        this.options.onRenameView?.(viewId, trimmed);
      },

      promotePreviewView: (viewId: string) => {
        this.controller.updateView(viewId, { preview: false });
      },

      closeView: (viewId: string) => {
        this.requestCloseView(viewId);
      },

      closeOtherViews: (groupId: string, keepViewId: string) => {
        const protectedSet = this.getProtectedViewIdsSet();
        const targetGroupId =
          groupId ||
          findGroupOfViewInTree(this.layoutState.rootGrid, keepViewId)?.id ||
          this.layoutState.activeGroupId;

        this.setLayoutState((prev) => {
          const nextTree = closeOtherViewsInGroupInTree(
            prev.rootGrid,
            targetGroupId,
            keepViewId,
            createFallbackContentsTree,
            protectedSet
          );
          const nextRuntimeViews = this.#pruneEvictedDynamicViews(
            nextTree,
            prev.runtimeViews,
            prev.floatingGroups
          );
          return {
            ...prev,
            rootGrid: nextTree,
            runtimeViews: nextRuntimeViews,
          };
        });
      },

      closeViewsToRight: (groupId: string, pivotViewId: string) => {
        const protectedSet = this.getProtectedViewIdsSet();
        const targetGroupId =
          groupId ||
          findGroupOfViewInTree(this.layoutState.rootGrid, pivotViewId)?.id ||
          this.layoutState.activeGroupId;

        this.setLayoutState((prev) => {
          const nextTree = closeViewsToRightInGroupInTree(
            prev.rootGrid,
            targetGroupId,
            pivotViewId,
            createFallbackContentsTree,
            protectedSet,
            this.mruViewIds
          );
          const nextRuntimeViews = this.#pruneEvictedDynamicViews(
            nextTree,
            prev.runtimeViews,
            prev.floatingGroups
          );
          return {
            ...prev,
            rootGrid: nextTree,
            runtimeViews: nextRuntimeViews,
          };
        });
      },

      closeSavedViews: (groupId?: string) => {
        const protectedSet = this.getProtectedViewIdsSet();
        const keepSet = new Set(protectedSet);
        for (const [id, spec] of this.getViewsMap().entries()) {
          if (spec.dirty) keepSet.add(id);
        }
        const targetGroupId = groupId || this.layoutState.activeGroupId;
        this.setLayoutState((prev) => {
          const nextTree = closeSavedViewsInGroupInTree(
            prev.rootGrid,
            targetGroupId,
            createFallbackContentsTree,
            keepSet,
            this.mruViewIds,
            protectedSet
          );
          const nextRuntimeViews = this.#pruneEvictedDynamicViews(
            nextTree,
            prev.runtimeViews,
            prev.floatingGroups
          );
          return {
            ...prev,
            rootGrid: nextTree,
            runtimeViews: nextRuntimeViews,
          };
        });
      },

      closeAllViews: (groupId?: string) => {
        const protectedSet = this.getProtectedViewIdsSet();
        const targetGroupId = groupId || this.layoutState.activeGroupId;
        this.setLayoutState((prev) => {
          const nextTree = closeAllViewsInGroupInTree(
            prev.rootGrid,
            targetGroupId,
            createFallbackContentsTree,
            protectedSet,
            this.mruViewIds
          );
          const nextRuntimeViews = this.#pruneEvictedDynamicViews(
            nextTree,
            prev.runtimeViews,
            prev.floatingGroups
          );
          return {
            ...prev,
            rootGrid: nextTree,
            runtimeViews: nextRuntimeViews,
          };
        });
      },

      splitGroup: (groupId: string, direction: LayoutOrientation) => {
        const grp = findGroupByIdInTree(this.layoutState.rootGrid, groupId);
        if (!grp || grp.locked) return;
        const viewToMove =
          grp.activeViewId || grp.views[grp.views.length - 1];
        if (!viewToMove) return;
        const zone: 'right' | 'bottom' =
          direction === 'horizontal' ? 'right' : 'bottom';
        this.splitGroupWithOptionalDuplicate(grp.id, viewToMove, zone);
      },

      splitActiveGroup: (direction: LayoutOrientation, newViewId?: string) => {
        const activeGrp = this.getActiveGroup();
        if (!activeGrp || activeGrp.locked) return;
        const viewToMove =
          newViewId ||
          activeGrp.activeViewId ||
          activeGrp.views[activeGrp.views.length - 1];
        if (!viewToMove) return;
        const zone: 'right' | 'bottom' =
          direction === 'horizontal' ? 'right' : 'bottom';
        this.splitGroupWithOptionalDuplicate(activeGrp.id, viewToMove, zone);
      },

      dockViewToGroup: (
        viewId: string,
        targetGroupId: string,
        zone: DockZone
      ) => {
        const spec = this.getViewsMap().get(viewId);
        this.setLayoutState((prev) => {
          const docked = dockViewToTargetInTree(
            prev.rootGrid,
            viewId,
            targetGroupId,
            zone,
            spec?.defaultRole || 'document',
            this.getFallbackTreeFactory()
          );
          return {
            ...prev,
            activeGroupId: docked.activeGroupId,
            rootGrid: docked.rootGrid,
          };
        });
      },

      dockViewToRootEdge: (
        viewId: string,
        zone: Exclude<DockZone, 'center'>
      ) => {
        const spec = this.getViewsMap().get(viewId);
        this.setLayoutState((prev) => {
          const docked = dockViewToRootEdgeInTree(
            prev.rootGrid,
            viewId,
            zone,
            spec?.defaultRole || 'tool',
            this.getFallbackTreeFactory()
          );
          return {
            ...prev,
            activeGroupId: docked.activeGroupId,
            rootGrid: docked.rootGrid,
          };
        });
      },

      dockViewToEdge: (viewId: string, slot: EdgeSlot) => {
        this.setLayoutState((prev) => {
          const docked = dockViewToEdgeSlotInTree(
            prev.rootGrid,
            viewId,
            slot,
            this.getFallbackTreeFactory()
          );
          return {
            ...prev,
            activeGroupId: docked.activeGroupId || prev.activeGroupId,
            rootGrid: docked.rootGrid,
          };
        });
      },

      floatView: (viewId: string, rect?: Partial<Rect>) => {
        this.floatView(viewId, rect);
      },

      floatGroup: (groupId?: string, rect?: Partial<Rect>) => {
        const targetId = groupId || this.layoutState.activeGroupId;
        this.floatGroup(targetId, rect);
      },

      redockFloatingView: (viewId: string, targetGroupId?: string) => {
        this.redockFloatingView(viewId, targetGroupId);
      },

      redockFloatingGroup: (
        floatingGroupId: string,
        targetGroupId?: string
      ) => {
        this.redockFloatingGroup(floatingGroupId, targetGroupId);
      },

      toggleFloatingCollapse: (floatingGroupId: string) => {
        this.setLayoutState((prev) => ({
          ...prev,
          floatingGroups: (prev.floatingGroups || []).map((fg) =>
            fg.id === floatingGroupId
              ? { ...fg, collapsed: !fg.collapsed, maximized: false }
              : fg
          ),
        }));
      },

      toggleFloatingMaximize: (floatingGroupId: string) => {
        this.setLayoutState((prev) => ({
          ...prev,
          floatingGroups: (prev.floatingGroups || []).map((fg) => {
            if (fg.id !== floatingGroupId) return fg;
            if (fg.maximized) {
              const r = fg.restoreRect || {
                left: 60,
                top: 40,
                width: 460,
                height: 320,
              };
              return {
                ...fg,
                maximized: false,
                collapsed: false,
                left: r.left,
                top: r.top,
                width: r.width,
                height: r.height,
              };
            }
            return {
              ...fg,
              maximized: true,
              collapsed: false,
              restoreRect: {
                left: fg.left,
                top: fg.top,
                width: fg.width,
                height: fg.height,
              },
              left: 8,
              top: 8,
              width: Math.max(280, this.containerSize.width - 16),
              height: Math.max(200, this.containerSize.height - 16),
            };
          }),
        }));
      },

      popoutView: (viewId: string, rect?: Partial<Rect>) => {
        this.popoutView(viewId, rect);
      },

      popoutGroup: (groupId?: string, rect?: Partial<Rect>) => {
        const targetId = groupId || this.layoutState.activeGroupId;
        this.popoutGroup(targetId, rect);
      },

      getPopoutViewIds: () => this.#getAllPopoutViewIds(),

      dockBackPopoutView: (
        viewId: string,
        preferredGroupId?: string,
        singleTabOnly?: boolean
      ) => {
        if (singleTabOnly) {
          this.recallSingleViewFromPopout(viewId);
        } else {
          this.recallPopoutView(viewId, preferredGroupId);
        }
      },

      setGroupOptions: (
        groupId: string,
        options: { showHeader?: boolean; locked?: boolean }
      ) => {
        this.setLayoutState((prev) => {
          const clone = cloneLayoutTree(prev.rootGrid);
          const grp = findGroupByIdInTree(clone, groupId);
          if (grp) {
            if (options.showHeader !== undefined) {
              grp.showHeader = options.showHeader;
            }
            if (options.locked !== undefined) {
              grp.locked = options.locked;
            }
          }
          return {
            ...prev,
            rootGrid: clone,
          };
        });
      },

      focusAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') => {
        const geom = this.solveGeometry();
        const nextId = findAdjacentGroupId(
          geom.groupRects,
          this.layoutState.activeGroupId,
          direction
        );
        if (nextId) {
          this.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: nextId,
            }),
            { recordHistory: false }
          );
          return true;
        }
        return false;
      },

      moveActiveViewToAdjacentGroup: (
        direction: 'left' | 'right' | 'up' | 'down'
      ) => {
        const activeId = this.getActiveViewId();
        if (!activeId) return false;
        const geom = this.solveGeometry();
        const filteredRects: Record<string, (typeof geom.groupRects)[string]> =
          {};
        for (const [gid, gRect] of Object.entries(geom.groupRects)) {
          if (
            gid === this.layoutState.activeGroupId ||
            (!gRect.node.locked && !gRect.node.edgeBar && !gRect.node.drawer)
          ) {
            filteredRects[gid] = gRect;
          }
        }
        const nextGrpId = findAdjacentGroupId(
          filteredRects,
          this.layoutState.activeGroupId,
          direction
        );
        if (!nextGrpId) return false;
        this.controller.dockViewToGroup(activeId, nextGrpId, 'center');
        return true;
      },

      focusNextGroup: (reverse?: boolean) => {
        const visibleGroups = this.getAllGroups().filter((g) => !g.collapsed);
        if (visibleGroups.length === 0) return;
        const idx = visibleGroups.findIndex(
          (g) => g.id === this.layoutState.activeGroupId
        );
        const step = reverse ? -1 : 1;
        const nextIdx =
          idx === -1
            ? 0
            : (idx + step + visibleGroups.length) % visibleGroups.length;
        this.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: visibleGroups[nextIdx].id,
          }),
          { recordHistory: false }
        );
      },

      swapGroups: (groupAId: string, groupBId: string) => {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: swapGroupsInTree(prev.rootGrid, groupAId, groupBId),
        }));
      },

      toggleGroupCollapse: (groupId: string) => {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, groupId),
        }));
      },

      toggleGroupLock: (groupId?: string) => {
        const targetId = groupId || this.layoutState.activeGroupId;
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleGroupLockStateInTree(prev.rootGrid, targetId),
        }));
      },

      toggleEdgeSlot: (slot: EdgeSlot) => {
        this.toggleEdgeSlot(slot);
      },

      toggleEdgeSlotDrawer: (slot: EdgeSlot) => {
        this.toggleEdgeSlotDrawerMode(slot);
      },

      isEdgeSlotDrawer: (slot: EdgeSlot) =>
        Boolean(this.layoutState.edgeDrawerSlots?.[slot]),

      toggleLeftColumn: () => {
        this.toggleSidePanel('left');
      },

      toggleRightColumn: () => {
        this.toggleSidePanel('right');
      },

      toggleMaximizeGroup: (groupId?: string) => {
        this.toggleMaximizeGroup(groupId);
      },

      equalizeSplit: (splitId?: string) => {
        if (splitId) {
          this.setLayoutState((prev) => ({
            ...prev,
            rootGrid: equalizeSplitChildrenInTree(prev.rootGrid, splitId),
          }));
        } else {
          this.equalizeMainGridSplits();
        }
      },

      resetLayout: () => {
        this.resetLayout();
      },

      applyPreset: (presetId: string) => {
        this.applyPreset(presetId);
      },

      setTheme: (themeId: string) => {
        this.setLayoutState(
          (prev) => ({
            ...prev,
            themeId,
          }),
          { recordHistory: false }
        );
      },

      setLocale: (nextLocale: RedDokiaLocale) => {
        this.localeOverride = nextLocale;
        this.notify();
      },

      getLocale: () => this.getActiveLocale(),

      openCommandPalette: () => {
        this.commandPaletteOpen = true;
        this.commandQuery = '';
        this.commandIndex = 0;
        this.#onOpenCommandPaletteHook?.();
        this.notify();
      },

      exportLayoutJson: () =>
        createSerializedSnapshotJson(
          this.layoutState,
          this.options.storageVersion !== undefined
            ? String(this.options.storageVersion)
            : '1',
          this.#getAllPopoutViewIds(),
          this.getFallbackTreeFactory()
        ),

      importLayoutJson: (jsonString: string) => {
        const versionStr =
          this.options.storageVersion !== undefined
            ? String(this.options.storageVersion)
            : '1';
        const restored = parseAndReconcileSnapshot(jsonString, {
          storageVersion: versionStr,
          requireVersionMatch: this.options.storageVersion !== undefined,
          baseViews: this.getBaseViewsRecord(),
          fallbackTreeFactory: this.getFallbackTreeFactory(),
          defaultThemeId: this.options.defaultThemeId || DEFAULT_THEME_ID,
          showStatusBar: this.isStatusBarEnabled(this.options),
          defaultActiveGroupId: this.layoutState.activeGroupId,
          existingState: this.layoutState,
          hasDirectDynamicComponent: (vid) =>
            this.dynamicRegisteredSpecs.has(vid),
        });
        if (!restored) return false;
        this.setLayoutState(restored);
        return true;
      },

      getLayoutState: () => this.layoutState,

      undoLayout: () => {
        const prev = this.history.undo(this.layoutState);
        if (!prev) return false;
        this.layoutState = prev;
        this.popoutWindows = reconcilePopoutWindowsWithLayout(
          this.popoutWindows,
          prev,
          this.mruViewIds
        );
        this.#syncEverMountedViews();
        this.#persistStateIfNeeded(prev);
        this.options.onLayoutChange?.(prev);
        this.notify();
        return true;
      },

      redoLayout: () => {
        const next = this.history.redo(this.layoutState);
        if (!next) return false;
        this.layoutState = next;
        this.popoutWindows = reconcilePopoutWindowsWithLayout(
          this.popoutWindows,
          next,
          this.mruViewIds
        );
        this.#syncEverMountedViews();
        this.#persistStateIfNeeded(next);
        this.options.onLayoutChange?.(next);
        this.notify();
        return true;
      },

      canUndo: () => this.history.canUndo(),

      canRedo: () => this.history.canRedo(),
    };
  }

  public destroy(): void {
    if (this.#toastTimer) {
      clearTimeout(this.#toastTimer);
      this.#toastTimer = null;
    }
    this.#listeners.clear();
  }
}

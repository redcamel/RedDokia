import {
  createSolvedGeometryBuffer,
  solveLayoutGeometry,
} from './geometrySolver';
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
  dockViewToTargetInTree,
  extractEdgeSlotConfigsFromTree,
  extractGroupViewsForFloatingInTree,
  type EdgeSlotRestoreConfig,
  openViewInContentsGroupInTree,
  reorderGroupViewInTree,
  resolveGroupIdInTree,
  scanEdgeGroups,
  toggleEdgeSlotInTree,
  toggleNodeCollapseInTree,
} from './treeOps';
import { resolveRedDokiaLocale } from './locales';
import { DEFAULT_THEME_ID, REDDOKIA_THEMES } from './themes';
import type {
  RedDokiaDockZone,
  EdgeGroupsScanResult,
  RedDokiaEdgeSlot,
  RedDokiaGroupNode,
  RedDokiaLayoutNode,
  RedDokiaLayoutOrientation,
  RedDokiaRect,
  RedDokiaController,
  RedDokiaExternalDragOptions,
  RedDokiaFloatingGroup,
  RedDokiaLayoutSchema,
  RedDokiaLayoutState,
  RedDokiaLocale,
  RedDokiaLocaleOverrides,
  RedDokiaLocaleStrings,
  RedDokiaNodeConstraints,
  RedDokiaOpenViewOptions,
  RedDokiaPanelShape,
  RedDokiaPopoutWindow,
  RedDokiaProps,
  RedDokiaStatusBarSchema,
  RedDokiaBaseThemeId,
  RedDokiaCustomThemeDefinition,
  RedDokiaTheme,
  RedDokiaThemeId,
  RedDokiaTopBarSchema,
  RedDokiaViewMetadataPatch,
  RedDokiaViewSchema,
  RedDokiaZoneLayoutSchema,
  RedDokiaSolvedGeometry,
  RedDokiaSplitNode,
} from './types';
import {
  normalizeFloatingZOrders,
  reconcilePopoutWindowsWithLayout,
  removeViewFromFloatingGroups,
  removeViewFromPopoutWindows,
} from './interactions/floatingUtils';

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
 * Builds a default single-stage workbench layout when `layout` is omitted.
 *
 * @ko `layout`이 생략되었을 때 모든 뷰를 중앙 본문(`contents`) 그룹에 배치하는 기본 워크벤치 레이아웃 트리를 생성합니다.
 */
export function createDefaultWorkbenchTree(views: RedDokiaViewSchema[]): RedDokiaSplitNode {
  if (views.length === 0) {
    return createFallbackContentsTree();
  }

  const viewIds = views.map((v) => v.id);
  return compileLayoutSchema({
    contents: {
      id: 'group-contents-1',
      size: 1000,
      children: viewIds,
      activeViewId: viewIds[0] || null,
    },
  });
}

/**
 * Normalizes the `views` array into a `RedDokiaViewSchema[]` array with resolved fallback titles.
 *
 * @ko `views` 배열을 `title`이 보장된 `RedDokiaViewSchema[]` 배열로 정규화합니다.
 */
export function normalizeViewsInput(
  views: RedDokiaViewSchema[] | undefined
): RedDokiaViewSchema[] {
  if (!views || !Array.isArray(views)) return [];
  return views.map((v) => {
    const { id, title } = v;
    if (title) return v;
    return {
      ...v,
      title: humanizeViewId(id),
    };
  });
}

/**
 * Resolves the initial normalized `RedDokiaSplitNode` layout tree from `options`.
 *
 * @ko 옵션으로부터 초기 정규화된 `RedDokiaSplitNode` 레이아웃 트리를 생성합니다.
 */
function resolveInitialLayoutTree(
  layout: RedDokiaLayoutSchema | undefined,
  views: RedDokiaViewSchema[]
): RedDokiaSplitNode {
  if (layout) {
    return compileLayoutSchema(layout);
  }
  return createDefaultWorkbenchTree(normalizeViewsInput(views));
}

function listAllGroupsInTree(node: RedDokiaLayoutNode): RedDokiaGroupNode[] {
  const out: RedDokiaGroupNode[] = [];
  function walk(n: RedDokiaLayoutNode) {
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

function findGroupContainingViewInTree(
  node: RedDokiaLayoutNode,
  viewId: string
): RedDokiaGroupNode | null {
  if (node.type === 'group') {
    return node.views.includes(viewId) ? node : null;
  }
  for (let i = 0; i < node.children.length; i++) {
    const found = findGroupContainingViewInTree(node.children[i], viewId);
    if (found) return found;
  }
  return null;
}

export function findGroupByIdInTree(
  node: RedDokiaLayoutNode,
  groupId: string
): RedDokiaGroupNode | null {
  function searchExact(n: RedDokiaLayoutNode, id: string): RedDokiaGroupNode | null {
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

export function activateViewInGroupInTree(
  root: RedDokiaSplitNode,
  viewId: string,
  groupId?: string
): RedDokiaSplitNode {
  const clone = cloneLayoutTree(root);
  function walk(node: RedDokiaLayoutNode, parent: RedDokiaSplitNode | null = null): boolean {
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
  root: RedDokiaSplitNode,
  groupId: string,
  collapsed: boolean
): RedDokiaSplitNode {
  const grp = findGroupByIdInTree(root, groupId);
  if (!grp || Boolean(grp.collapsed) === collapsed) return root;
  return toggleNodeCollapseInTree(root, groupId);
}

function toggleGroupLockStateInTree(
  root: RedDokiaSplitNode,
  groupId: string
): RedDokiaSplitNode {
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
type RedDokiaStoreListener = () => void;

/**
 * Pure TypeScript headless state store and `RedDokiaController` state machine.
 * Contains zero framework dependencies and drives `reddokia` and all framework adapters (React, Vue, Svelte).
 *
 * @ko 프레임워크 의존성이 전혀 없는 순수 TypeScript 상태 저장소이자 `RedDokiaController` 상태 머신 클래스입니다.
 */
export class RedDokiaStore {
  #options: RedDokiaProps;
  #layoutState: RedDokiaLayoutState;
  #popoutWindows: RedDokiaPopoutWindow[] = [];
  #mruViewIds: string[] = [];
  #everMountedViewIds: Set<string> = new Set();
  #dynamicRegisteredSchemas: Map<string, RedDokiaViewSchema> = new Map();
  #dynamicSchemasVersion = 0;
  #cachedViewsKeyViews: RedDokiaProps['views'] | undefined = undefined;
  #cachedViewsKeyVersion = -1;
  #cachedViewsKeyRuntime: Record<string, RedDokiaViewMetadataPatch> | undefined =
    undefined;
  #cachedViewsMap: Map<string, RedDokiaViewSchema> | null = null;
  #cachedViewsRecord: Record<string, RedDokiaViewSchema> | null = null;
  #cachedThemeKeyId: string | null = null;
  #cachedThemeKeyCustom: Partial<RedDokiaTheme> | undefined = undefined;
  #cachedThemeKeyRegistry:
    | Record<string, RedDokiaCustomThemeDefinition>
    | undefined = undefined;
  #cachedActiveTheme: RedDokiaTheme | null = null;
  #cachedLocaleKeyCode: RedDokiaLocale | null = null;
  #cachedLocaleKeyOverrides: RedDokiaLocaleOverrides | undefined = undefined;
  #cachedLocaleStrings: RedDokiaLocaleStrings | null = null;
  #localeOverride: RedDokiaLocale | null = null;
  #panelShapeOverride: RedDokiaPanelShape | null = null;
  #activeLayoutSchema: RedDokiaLayoutSchema | null = null;
  #initialEdgeSlotConfigs: Map<RedDokiaEdgeSlot, EdgeSlotRestoreConfig> =
    new Map();
  #containerSize: { width: number; height: number } = {
    width: 1280,
    height: 800,
  };
  #contextMenu: {
    x: number;
    y: number;
    viewId: string;
    groupId: string;
    source?: 'tab' | 'edgebar';
    edgeSlot?: RedDokiaEdgeSlot;
  } | null = null;

  readonly #controller: RedDokiaController;
  #externalDragStarter:
    | ((
        event: {
          clientX: number;
          clientY: number;
          button?: number;
          altKey?: boolean;
        },
        options: RedDokiaExternalDragOptions
      ) => void)
    | null = null;

  #geometryBuffer: RedDokiaSolvedGeometry = createSolvedGeometryBuffer();
  #listeners: Set<RedDokiaStoreListener> = new Set();

  constructor(options: RedDokiaProps) {
    this.#options = options;
    this.#layoutState = this.#createInitialState(options);
    this.#syncEverMountedViews();
    this.#syncInitialMru();
    this.#controller = this.#buildController();
  }

  public get options(): RedDokiaProps {
    return this.#options;
  }

  public get layoutState(): RedDokiaLayoutState {
    return this.#layoutState;
  }

  public set layoutState(next: RedDokiaLayoutState) {
    this.#layoutState = next;
  }

  public get popoutWindows(): RedDokiaPopoutWindow[] {
    return this.#popoutWindows;
  }

  public get mruViewIds(): string[] {
    return this.#mruViewIds;
  }

  public get everMountedViewIds(): ReadonlySet<string> {
    return this.#everMountedViewIds;
  }

  public get dynamicRegisteredSchemas(): ReadonlyMap<string, RedDokiaViewSchema> {
    return this.#dynamicRegisteredSchemas;
  }

  public get containerSize(): { width: number; height: number } {
    return this.#containerSize;
  }

  public set containerSize(next: { width: number; height: number }) {
    this.#containerSize = next;
  }

  public get contextMenu(): {
    x: number;
    y: number;
    viewId: string;
    groupId: string;
    source?: 'tab' | 'edgebar';
    edgeSlot?: RedDokiaEdgeSlot;
  } | null {
    return this.#contextMenu;
  }

  public set contextMenu(
    next: {
      x: number;
      y: number;
      viewId: string;
      groupId: string;
      source?: 'tab' | 'edgebar';
      edgeSlot?: RedDokiaEdgeSlot;
    } | null
  ) {
    this.#contextMenu = next;
  }

  public setExternalDragStarter(
    starter:
      | ((
          event: {
            clientX: number;
            clientY: number;
            button?: number;
            altKey?: boolean;
          },
          options: RedDokiaExternalDragOptions
        ) => void)
      | null
  ): void {
    this.#externalDragStarter = starter;
  }

  public prepareExternalViewPatch(options: RedDokiaExternalDragOptions): void {
    const { viewId, templateId, title, icon, params } = options;
    if (!viewId) return;
    const hasMeta =
      templateId !== undefined ||
      title !== undefined ||
      icon !== undefined ||
      params !== undefined;
    if (!hasMeta) return;
    const prevPatch = this.#layoutState.runtimeViews?.[viewId];
    this.#layoutState = {
      ...this.#layoutState,
      runtimeViews: {
        ...(this.#layoutState.runtimeViews || {}),
        [viewId]: {
          ...prevPatch,
          ...(templateId !== undefined ? { templateId } : {}),
          ...(title !== undefined ? { title } : {}),
          ...(icon !== undefined ? { icon } : {}),
          ...(params !== undefined ? { params } : {}),
        },
      },
    };
  }

  public get controller(): RedDokiaController {
    return this.#controller;
  }

  readonly #fallbackTreeFactory: () => RedDokiaSplitNode = () =>
    resolveInitialLayoutTree(this.#options.layout, this.#options.views);

  public getFallbackTreeFactory(): () => RedDokiaSplitNode {
    return this.#fallbackTreeFactory;
  }

  #getNormalizedViewsList(): RedDokiaViewSchema[] {
    return normalizeViewsInput(this.#options.views);
  }

  #getBaseViewsRecord(): Record<string, RedDokiaViewSchema> {
    const out: Record<string, RedDokiaViewSchema> = {};
    const list = this.#getNormalizedViewsList();
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      out[v.id] = v;
    }
    return out;
  }

  public getActiveTopBarSchema(
    opts: RedDokiaProps = this.#options
  ): RedDokiaTopBarSchema | null {
    const activeSchema = this.#activeLayoutSchema;
    if (
      activeSchema &&
      typeof activeSchema === 'object' &&
      'topBar' in activeSchema
    ) {
      const tb = (activeSchema as RedDokiaZoneLayoutSchema).topBar;
      if (!tb) return null;
      return tb === true ? {} : tb;
    }
    const baseSchema = opts.layout;
    if (
      baseSchema &&
      typeof baseSchema === 'object' &&
      'topBar' in baseSchema
    ) {
      const tb = (baseSchema as RedDokiaZoneLayoutSchema).topBar;
      if (!tb) return null;
      return tb === true ? {} : tb;
    }
    return null;
  }

  public getActiveStatusBarSchema(
    opts: RedDokiaProps = this.#options
  ): RedDokiaStatusBarSchema | null {
    const activeSchema = this.#activeLayoutSchema;
    if (
      activeSchema &&
      typeof activeSchema === 'object' &&
      'statusBar' in activeSchema
    ) {
      const sb = (activeSchema as RedDokiaZoneLayoutSchema).statusBar;
      if (!sb) return null;
      return sb === true ? {} : sb;
    }
    const baseSchema = opts.layout;
    if (
      baseSchema &&
      typeof baseSchema === 'object' &&
      'statusBar' in baseSchema
    ) {
      const sb = (baseSchema as RedDokiaZoneLayoutSchema).statusBar;
      if (!sb) return null;
      return sb === true ? {} : sb;
    }
    return null;
  }

  public isTopBarEnabled(opts: RedDokiaProps = this.#options): boolean {
    return this.getActiveTopBarSchema(opts) !== null;
  }

  public getActiveEmptyContentsRenderer(
    opts: RedDokiaProps = this.#options
  ): unknown {
    const extractFromSchema = (schema?: RedDokiaLayoutSchema | null): unknown => {
      if (!schema || typeof schema !== 'object') return undefined;
      if (
        'emptyContents' in schema &&
        (schema as RedDokiaZoneLayoutSchema).emptyContents
      ) {
        return (schema as RedDokiaZoneLayoutSchema).emptyContents;
      }
      if ('contents' in schema) {
        const contentsVal = (schema as RedDokiaZoneLayoutSchema).contents;
        if (
          contentsVal &&
          typeof contentsVal === 'object' &&
          !Array.isArray(contentsVal) &&
          'emptyContents' in contentsVal &&
          contentsVal.emptyContents
        ) {
          return contentsVal.emptyContents;
        }
      }
      return undefined;
    };

    return (
      extractFromSchema(this.#activeLayoutSchema) ??
      extractFromSchema(opts.layout)
    );
  }

  #isLeftEdgeBarEnabled(rootGrid?: RedDokiaLayoutNode): boolean {
    const tree = rootGrid || this.#layoutState?.rootGrid;
    if (!tree) return false;
    const all = listAllGroupsInTree(tree);
    return all.some((g) =>
      Boolean(
        (g.edgeSlot?.startsWith('left') || g.edgeSlot === 'bottom-left') &&
          g.edgeBar
      )
    );
  }

  #isRightEdgeBarEnabled(rootGrid?: RedDokiaLayoutNode): boolean {
    const tree = rootGrid || this.#layoutState?.rootGrid;
    if (!tree) return false;
    const all = listAllGroupsInTree(tree);
    return all.some((g) =>
      Boolean(
        (g.edgeSlot?.startsWith('right') || g.edgeSlot === 'bottom-right') &&
          g.edgeBar
      )
    );
  }

  #createInitialState(
    opts: RedDokiaProps
  ): RedDokiaLayoutState {
    const {
      theme: optTheme,
      layout,
      views,
      storageKey,
    } = opts;
    const defaultThemeId = optTheme || DEFAULT_THEME_ID;

    const fallbackFactory = () => resolveInitialLayoutTree(layout, views);
    const rootGrid = fallbackFactory();
    this.#initialEdgeSlotConfigs = extractEdgeSlotConfigsFromTree(rootGrid);
    const showLeftEdgeBar = this.#isLeftEdgeBarEnabled(rootGrid);
    const showRightEdgeBar = this.#isRightEdgeBarEnabled(rootGrid);
    const allGroups = listAllGroupsInTree(rootGrid);
    const contentsGrp =
      allGroups.find((g) => g.isContentsRootGroup || (!g.edgeBar && !g.edgeSlot)) ||
      allGroups[0];
    const defaultActiveGroupId = contentsGrp?.id || 'group-contents-1';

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
            baseViews,
            fallbackTreeFactory: fallbackFactory,
            defaultThemeId,
            defaultActiveGroupId,
          });
          if (restored) {
            return restored;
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
      activeGroupId: defaultActiveGroupId,
      maximizedGroupId: null,
      rootGrid,
      floatingGroups: [],
      runtimeViews: {},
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

  public updateOptions(nextOptions: Partial<RedDokiaProps>): void {
    const prev = this.#options;
    this.#options = { ...prev, ...nextOptions };

    let shouldNotify = false;

    if (
      nextOptions.theme !== undefined &&
      nextOptions.theme !== prev.theme &&
      nextOptions.theme !== this.#layoutState.themeId
    ) {
      this.#layoutState = {
        ...this.#layoutState,
        themeId: nextOptions.theme,
      };
      shouldNotify = true;
    }

    if (nextOptions.layout !== prev.layout) {
      const nextLeft = this.#isLeftEdgeBarEnabled(this.#layoutState.rootGrid);
      const nextRight = this.#isRightEdgeBarEnabled(this.#layoutState.rootGrid);
      this.#layoutState = {
        ...this.#layoutState,
        edgeBars: {
          ...this.#layoutState.edgeBars,
          left: nextLeft,
          right: nextRight,
        },
      };
      shouldNotify = true;
    }

    if (
      nextOptions.locale !== undefined &&
      nextOptions.locale !== prev.locale
    ) {
      this.#localeOverride = null;
      shouldNotify = true;
    }

    if (
      nextOptions.panelShape !== undefined &&
      nextOptions.panelShape !== prev.panelShape
    ) {
      this.#panelShapeOverride = null;
      shouldNotify = true;
    }

    if (
      nextOptions.views !== prev.views ||
      nextOptions.layout !== prev.layout ||
      nextOptions.themeTokens !== prev.themeTokens ||
      nextOptions.themes !== prev.themes ||
      nextOptions.locale !== prev.locale ||
      nextOptions.panelShape !== prev.panelShape ||
      nextOptions.groupActions !== prev.groupActions ||
      nextOptions.tabContextMenu !== prev.tabContextMenu ||
      nextOptions.localeStrings !== prev.localeStrings ||
      nextOptions.popoutFavicon !== prev.popoutFavicon ||
      nextOptions.className !== prev.className ||
      nextOptions.style !== prev.style
    ) {
      shouldNotify = true;
    }

    if (shouldNotify) {
      this.#syncEverMountedViews();
      this.notify();
    }
  }

  public getActiveLocale(): RedDokiaLocale {
    return this.#localeOverride ?? this.#options.locale ?? 'en';
  }

  public getActivePanelShape(): RedDokiaPanelShape {
    return this.#panelShapeOverride ?? this.#options.panelShape ?? 'rounded';
  }

  public setPanelShape(shape: RedDokiaPanelShape): void {
    const normalized: RedDokiaPanelShape =
      shape === 'sharp' ? 'sharp' : 'rounded';
    if (this.getActivePanelShape() === normalized) return;
    this.#panelShapeOverride = normalized;
    this.#layoutState = { ...this.#layoutState };
    this.notify();
  }

  public resolveGroupActions(activeViewId: string | null): unknown {
    if (activeViewId) {
      const viewActions = this.getViewsMap().get(activeViewId)?.groupActions;
      if (viewActions !== undefined) return viewActions;
    }
    return this.#options.groupActions;
  }

  public getLocaleStrings(): RedDokiaLocaleStrings {
    const locale = this.getActiveLocale();
    const overrides = this.#options.localeStrings;
    if (
      this.#cachedLocaleStrings &&
      this.#cachedLocaleKeyCode === locale &&
      this.#cachedLocaleKeyOverrides === overrides
    ) {
      return this.#cachedLocaleStrings;
    }
    const resolved = resolveRedDokiaLocale(locale, overrides);
    this.#cachedLocaleKeyCode = locale;
    this.#cachedLocaleKeyOverrides = overrides;
    this.#cachedLocaleStrings = resolved;
    return resolved;
  }

  public getActiveTheme(): RedDokiaTheme {
    const { themeId } = this.#layoutState;
    const { themeTokens, themes } = this.#options;
    if (
      this.#cachedActiveTheme &&
      this.#cachedThemeKeyId === themeId &&
      this.#cachedThemeKeyCustom === themeTokens &&
      this.#cachedThemeKeyRegistry === themes
    ) {
      return this.#cachedActiveTheme;
    }
    const themeSpecific = themes?.[themeId];
    const resolvedBaseId: RedDokiaBaseThemeId =
      themeSpecific?.base ?? (themeId === 'light' ? 'light' : 'dark');
    const baseTheme =
      REDDOKIA_THEMES[resolvedBaseId] || REDDOKIA_THEMES.dark;
    const resolved: RedDokiaTheme = {
      ...baseTheme,
      ...(themeTokens ?? {}),
      ...(themeSpecific ?? {}),
      id: themeId,
      base: resolvedBaseId,
    };
    this.#cachedThemeKeyId = themeId;
    this.#cachedThemeKeyCustom = themeTokens;
    this.#cachedThemeKeyRegistry = themes;
    this.#cachedActiveTheme = resolved;
    return resolved;
  }

  public getViewsMap(): Map<string, RedDokiaViewSchema> {
    const optViews = this.#options.views;
    const dynVer = this.#dynamicSchemasVersion;
    const runtimeViews = this.#layoutState.runtimeViews;
    if (
      this.#cachedViewsMap &&
      this.#cachedViewsKeyViews === optViews &&
      this.#cachedViewsKeyVersion === dynVer &&
      this.#cachedViewsKeyRuntime === runtimeViews
    ) {
      return this.#cachedViewsMap;
    }

    const map = new Map<string, RedDokiaViewSchema>();
    const list = this.#getNormalizedViewsList();
    for (let i = 0; i < list.length; i++) {
      const v = list[i];
      map.set(v.id, v);
    }
    for (const [id, spec] of this.#dynamicRegisteredSchemas.entries()) {
      const existing = map.get(id);
      map.set(id, existing ? { ...existing, ...spec } : spec);
    }
    if (runtimeViews) {
      for (const id in runtimeViews) {
        const patch = runtimeViews[id];
        if (!patch) continue;
        const base =
          map.get(id) ||
          (patch.templateId ? map.get(patch.templateId) : undefined);
        const cleanPatch: Record<string, unknown> = {};
        for (const k in patch) {
          const val = (patch as Record<string, unknown>)[k];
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
    }

    this.#cachedViewsKeyViews = optViews;
    this.#cachedViewsKeyVersion = dynVer;
    this.#cachedViewsKeyRuntime = runtimeViews;
    this.#cachedViewsMap = map;
    this.#cachedViewsRecord = null;
    return map;
  }

  public getViewsRecord(): Record<string, RedDokiaViewSchema> {
    const map = this.getViewsMap();
    if (this.#cachedViewsRecord) {
      return this.#cachedViewsRecord;
    }
    const out: Record<string, RedDokiaViewSchema> = {};
    for (const [k, v] of map) {
      out[k] = v;
    }
    this.#cachedViewsRecord = out;
    return out;
  }

  public getAllGroups(): RedDokiaGroupNode[] {
    return listAllGroupsInTree(this.layoutState.rootGrid);
  }

  public getEdgeGroups(): EdgeGroupsScanResult {
    return scanEdgeGroups(this.layoutState.rootGrid);
  }

  public getActiveGroup(): RedDokiaGroupNode | undefined {
    const allGroups = this.getAllGroups();
    return (
      allGroups.find((g) => g.id === this.layoutState.activeGroupId) ||
      allGroups[0]
    );
  }

  #getActiveFloatingGroup(): RedDokiaFloatingGroup | null {
    return (
      (this.#layoutState.floatingGroups || []).find(
        (fg) => fg.id === this.#layoutState.activeGroupId
      ) || null
    );
  }

  public getActiveViewId(): string | null {
    const activeFl = this.#getActiveFloatingGroup();
    if (activeFl) {
      return activeFl.activeViewId || activeFl.views[0] || null;
    }
    const activeGrp = this.getActiveGroup();
    return activeGrp?.activeViewId || null;
  }

  public solveGeometry(): RedDokiaSolvedGeometry {
    const { islandGap } = this.getActiveTheme();
    const viewsRec = this.getViewsRecord();
    const {
      rootGrid,
      maximizedGroupId,
      floatingGroups,
    } = this.layoutState;
    const { width, height } = this.containerSize;
    return solveLayoutGeometry(
      rootGrid,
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
      viewsRec
    );
  }

  public activateGroup(groupId: string): void {
    this.setLayoutState(
      (prev) => {
        const clickedGrp = findGroupByIdInTree(prev.rootGrid, groupId);
        const resolvedGroupId = clickedGrp ? clickedGrp.id : groupId;
        if (prev.activeGroupId === resolvedGroupId) {
          return prev;
        }
        return {
          ...prev,
          activeGroupId: resolvedGroupId,
        };
      }
    );
  }

  #syncEverMountedViews(): void {
    const viewsMap = this.getViewsMap();
    for (const [id, spec] of viewsMap.entries()) {
      if (spec.eagerMount) {
        this.#everMountedViewIds.add(id);
      }
    }
    const allGroups = this.getAllGroups();
    for (let i = 0; i < allGroups.length; i++) {
      const grp = allGroups[i];
      if (!grp.collapsed && grp.activeViewId) {
        this.#everMountedViewIds.add(grp.activeViewId);
      }
    }
    const floating = this.#layoutState.floatingGroups || [];
    for (let i = 0; i < floating.length; i++) {
      const fg = floating[i];
      const activeId = fg.activeViewId || fg.views[0];
      if (activeId) {
        this.#everMountedViewIds.add(activeId);
      }
    }
    for (let i = 0; i < this.#popoutWindows.length; i++) {
      const p = this.#popoutWindows[i];
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      for (let j = 0; j < list.length; j++) {
        this.#everMountedViewIds.add(list[j]);
      }
    }
  }

  #syncInitialMru(): void {
    const activeId = this.getActiveViewId();
    if (activeId && !this.#mruViewIds.includes(activeId)) {
      this.#mruViewIds = [activeId, ...this.#mruViewIds].slice(0, 24);
    }
  }

  #recordMru(viewId: string | null): void {
    if (!viewId) return;
    if (this.#mruViewIds[0] === viewId) return;
    this.#mruViewIds = [
      viewId,
      ...this.#mruViewIds.filter((id) => id !== viewId),
    ].slice(0, 24);
  }

  #getAllPopoutViewIds(): string[] {
    const out: string[] = [];
    for (let i = 0; i < this.#popoutWindows.length; i++) {
      const p = this.#popoutWindows[i];
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      for (let j = 0; j < list.length; j++) {
        out.push(list[j]);
      }
    }
    return out;
  }

  #pruneEvictedDynamicViews(
    nextTree: RedDokiaSplitNode,
    currentRuntimeViews: Record<string, RedDokiaViewMetadataPatch> | undefined,
    nextFloating: RedDokiaFloatingGroup[] | undefined
  ): Record<string, RedDokiaViewMetadataPatch> | undefined {
    const baseViews = this.#getBaseViewsRecord();
    const popoutIds = this.#getAllPopoutViewIds();
    const nextRuntime = pruneClosedDynamicViews(
      nextTree,
      currentRuntimeViews,
      nextFloating,
      baseViews,
      (evictedId) => {
        if (this.#dynamicRegisteredSchemas.delete(evictedId)) {
          this.#dynamicSchemasVersion++;
        }
        this.#everMountedViewIds.delete(evictedId);
      },
      popoutIds
    );

    const mountedIds = new Set<string>(popoutIds);
    const collectMounted = (node: RedDokiaLayoutNode) => {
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
    for (const dynId of Array.from(this.#dynamicRegisteredSchemas.keys())) {
      if (!baseViews[dynId] && !mountedIds.has(dynId) && this.#everMountedViewIds.has(dynId)) {
        if (this.#dynamicRegisteredSchemas.delete(dynId)) {
          this.#dynamicSchemasVersion++;
        }
        this.#everMountedViewIds.delete(dynId);
      }
    }
    return nextRuntime;
  }

  #persistStateIfNeeded(state: RedDokiaLayoutState): void {
    if (!this.#options.storageKey || typeof localStorage === 'undefined') return;
    try {
      const json = createSerializedSnapshotJson(
        state,
        '1',
        this.#getAllPopoutViewIds(),
        this.getFallbackTreeFactory()
      );
      localStorage.setItem(this.#options.storageKey, json);
    } catch {
      // Ignore storage quota errors
    }
  }

  public setLayoutState(
    updater:
      | RedDokiaLayoutState
      | ((prev: RedDokiaLayoutState) => RedDokiaLayoutState)
  ): void {
    const prev = this.#layoutState;
    const next = typeof updater === 'function' ? updater(prev) : updater;
    if (next === prev) return;

    this.#layoutState = next;
    this.#popoutWindows = reconcilePopoutWindowsWithLayout(
      this.#popoutWindows,
      next,
      this.#mruViewIds
    );
    this.#syncEverMountedViews();
    this.#recordMru(this.getActiveViewId());
    this.#persistStateIfNeeded(next);

    this.notify();
    this.#options.onLayoutChange?.(next);
  }

  public setPopoutWindows(
    updater:
      | RedDokiaPopoutWindow[]
      | ((prev: RedDokiaPopoutWindow[]) => RedDokiaPopoutWindow[])
  ): void {
    const next =
      typeof updater === 'function' ? updater(this.#popoutWindows) : updater;
    if (next === this.#popoutWindows) return;
    this.#popoutWindows = next;
    this.#syncEverMountedViews();
    this.#persistStateIfNeeded(this.#layoutState);
    this.notify();
  }

  public setContainerSize(width: number, height: number): void {
    if (
      width <= 0 ||
      height <= 0 ||
      (this.#containerSize.width === width &&
        this.#containerSize.height === height)
    ) {
      return;
    }
    this.#containerSize = { width, height };

    const floatingGroups = this.#layoutState.floatingGroups;
    if (floatingGroups && floatingGroups.length > 0) {
      const maxWinW = Math.max(180, width - 16);
      const maxWinH = Math.max(120, height - 16);
      let anyClamped = false;
      for (let i = 0; i < floatingGroups.length; i++) {
        const fg = floatingGroups[i];
        const nextW = Math.min(fg.width, maxWinW);
        const nextH = Math.min(fg.height, maxWinH);
        const maxLeft = Math.max(0, width - nextW);
        const maxTop = Math.max(0, height - nextH);
        const nextLeft = Math.max(0, Math.min(fg.left, maxLeft));
        const nextTop = Math.max(0, Math.min(fg.top, maxTop));
        if (
          nextW !== fg.width ||
          nextH !== fg.height ||
          nextLeft !== fg.left ||
          nextTop !== fg.top
        ) {
          anyClamped = true;
          break;
        }
      }
      if (anyClamped) {
        const clamped = floatingGroups.map((fg) => {
          const nextW = Math.min(fg.width, maxWinW);
          const nextH = Math.min(fg.height, maxWinH);
          const maxLeft = Math.max(0, width - nextW);
          const maxTop = Math.max(0, height - nextH);
          const nextLeft = Math.max(0, Math.min(fg.left, maxLeft));
          const nextTop = Math.max(0, Math.min(fg.top, maxTop));
          if (
            nextW === fg.width &&
            nextH === fg.height &&
            nextLeft === fg.left &&
            nextTop === fg.top
          ) {
            return fg;
          }
          return {
            ...fg,
            left: nextLeft,
            top: nextTop,
            width: nextW,
            height: nextH,
          };
        });
        this.#layoutState = {
          ...this.#layoutState,
          floatingGroups: clamped,
        };
      }
    }

    this.notify();
  }

  #getProtectedViewIdsSet(): Set<string> {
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
      const hostPopout = this.popoutWindows.find((p) => {
        const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
        return list.includes(viewId);
      });
      if (hostPopout) {
        this.setPopoutWindows((prev) =>
          removeViewFromPopoutWindows(prev, viewId, this.mruViewIds)
        );
        return;
      }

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
          const hostGrp = findGroupContainingViewInTree(prev.rootGrid, viewId);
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
              this.#getProtectedViewIdsSet()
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

    const beforeCloseGuard =
      spec?.onBeforeClose ?? this.options.onBeforeCloseView;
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
      // Ignore guard errors and abort close
    }
  }

  public toggleEdgeSlot(slot: RedDokiaEdgeSlot): void {
    this.setLayoutState((prev) => ({
      ...prev,
      rootGrid: toggleEdgeSlotInTree(prev.rootGrid, slot),
    }));
  }

  public activateTabInEdgeSlot(slot: RedDokiaEdgeSlot, viewId: string): void {
    const edgeGroups = this.getEdgeGroups();
    const map: Record<RedDokiaEdgeSlot, RedDokiaGroupNode | null> = {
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
      const nextTree = activateOrToggleEdgeViewInTree(
        prev.rootGrid,
        target.id,
        viewId
      );
      const updatedTarget = findGroupByIdInTree(nextTree, target.id);
      const nowOpen = Boolean(updatedTarget && !updatedTarget.collapsed);
      return {
        ...prev,
        activeGroupId: nowOpen ? target.id : prev.activeGroupId,
        rootGrid: nextTree,
      };
    });
  }

  public toggleEdgeBar(edge: 'left' | 'right' | 'bottom'): void {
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
    if (edge === 'left') {
      const targetNode = leftCol || leftTopEdgeBar || leftBottomEdgeBar;
      if (targetNode) {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, targetNode.id),
        }));
      }
    } else if (edge === 'right') {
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

  public resetLayout(): void {
    this.#activeLayoutSchema = null;

    this.setLayoutState((prev) => {
      const rootGrid = resolveInitialLayoutTree(
        this.#options.layout,
        this.#options.views
      );
      this.#initialEdgeSlotConfigs = extractEdgeSlotConfigsFromTree(rootGrid);
      const showLeftEdgeBar = this.#isLeftEdgeBarEnabled(rootGrid);
      const showRightEdgeBar = this.#isRightEdgeBarEnabled(rootGrid);
      const all = listAllGroupsInTree(rootGrid);
      const contents =
        all.find((g) => g.isContentsRootGroup || (!g.edgeBar && !g.edgeSlot)) || all[0];
      this.#pruneEvictedDynamicViews(rootGrid, prev.runtimeViews, []);
      return {
        ...prev,
        edgeBars: {
          ...prev.edgeBars,
          left: showLeftEdgeBar,
          right: showRightEdgeBar,
        },
        activeGroupId: contents?.id || 'group-contents-1',
        maximizedGroupId: null,
        rootGrid,
        floatingGroups: [],
        runtimeViews: {},
      };
    });
    this.setPopoutWindows([]);
  }

  public setLayout(schema: RedDokiaLayoutSchema): void {
    if (!schema) return;
    this.#activeLayoutSchema = schema;
    this.setLayoutState((prev) => {
      const rootGrid = compileLayoutSchema(schema);
      this.#initialEdgeSlotConfigs = extractEdgeSlotConfigsFromTree(rootGrid);
      const showLeftEdgeBar = this.#isLeftEdgeBarEnabled(rootGrid);
      const showRightEdgeBar = this.#isRightEdgeBarEnabled(rootGrid);
      const all = listAllGroupsInTree(rootGrid);
      const contents =
        all.find((g) => g.isContentsRootGroup || (!g.edgeBar && !g.edgeSlot)) || all[0];
      return {
        ...prev,
        edgeBars: {
          ...prev.edgeBars,
          left: showLeftEdgeBar,
          right: showRightEdgeBar,
        },
        activeGroupId: contents?.id || prev.activeGroupId,
        maximizedGroupId: null,
        rootGrid,
        floatingGroups: [],
      };
    });
  }

  public splitGroupWithView(
    sourceGroupId: string,
    viewId: string,
    zone: 'left' | 'right' | 'top' | 'bottom'
  ): void {
    const grp = findGroupByIdInTree(this.layoutState.rootGrid, sourceGroupId);
    if (!grp || grp.locked) return;

    if (grp.views.includes(viewId) && grp.views.length <= 1) {
      return;
    }

    this.setLayoutState((prev) => {
      const docked = dockViewToTargetInTree(
        prev.rootGrid,
        viewId,
        sourceGroupId,
        zone,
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

  #resolveInitialFloatingRect(
    sourceGroupId: string | undefined,
    originEdgeSlot: RedDokiaEdgeSlot | undefined,
    minWidth: number,
    minHeight: number,
    existingCount: number,
    explicitRect?: Partial<RedDokiaRect>
  ): RedDokiaRect {
    const cw = this.containerSize.width;
    const ch = this.containerSize.height;
    const hasViewport = cw > 0 && ch > 0;
    const maxW = hasViewport
      ? Math.max(minWidth, Math.round(cw * 0.75))
      : Infinity;
    const maxH = hasViewport
      ? Math.max(minHeight, Math.round(ch * 0.8))
      : Infinity;

    let inheritedW: number | undefined;
    let inheritedH: number | undefined;
    if (
      sourceGroupId &&
      hasViewport &&
      (explicitRect?.width === undefined || explicitRect?.height === undefined)
    ) {
      const solved = this.solveGeometry();
      const srcEntry = solved.groupRects[sourceGroupId];
      if (srcEntry && srcEntry.width >= 60 && srcEntry.height >= 60) {
        inheritedW = Math.round(srcEntry.width);
        inheritedH = Math.round(srcEntry.height);
      }
    }

    const isVerticalEdge =
      originEdgeSlot === 'left-top' ||
      originEdgeSlot === 'left-bottom' ||
      originEdgeSlot === 'right-top' ||
      originEdgeSlot === 'right-bottom';
    const isHorizontalEdge =
      originEdgeSlot === 'bottom-left' || originEdgeSlot === 'bottom-right';

    const fallbackW = isVerticalEdge ? 320 : isHorizontalEdge ? 520 : 440;
    const fallbackH = isVerticalEdge ? 440 : isHorizontalEdge ? 260 : 320;

    const rawW = explicitRect?.width ?? inheritedW ?? fallbackW;
    const rawH = explicitRect?.height ?? inheritedH ?? fallbackH;
    const width =
      explicitRect?.width !== undefined
        ? Math.max(minWidth, Math.round(rawW))
        : Math.max(minWidth, Math.min(maxW, Math.round(rawW)));
    const height =
      explicitRect?.height !== undefined
        ? Math.max(minHeight, Math.round(rawH))
        : Math.max(minHeight, Math.min(maxH, Math.round(rawH)));

    const offsetIdx = existingCount % 5;
    const defaultLeft = Math.max(
      16,
      Math.round((cw - width) / 2) + offsetIdx * 24
    );
    const defaultTop = Math.max(
      16,
      Math.round((ch - height) / 2) + offsetIdx * 24
    );

    let left = explicitRect?.left ?? defaultLeft;
    let top = explicitRect?.top ?? defaultTop;
    if (explicitRect?.left === undefined && hasViewport) {
      left = Math.max(8, Math.min(left, Math.max(8, cw - width - 8)));
    }
    if (explicitRect?.top === undefined && hasViewport) {
      top = Math.max(8, Math.min(top, Math.max(8, ch - height - 8)));
    }

    return { left, top, width, height };
  }

  public floatView(
    viewId: string,
    rect?: Partial<RedDokiaRect>
  ): void {
    const viewsMap = this.getViewsMap();
    const spec = viewsMap.get(viewId);
    if (!spec) return;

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

      const sourceGroup = findGroupContainingViewInTree(prev.rootGrid, viewId);
      const originEdgeSlot = sourceGroup?.edgeSlot;
      const originEdgeSize = originEdgeSlot
        ? sourceGroup?.cachedSize || sourceGroup?.size
        : undefined;
      const originEdgeConstraints =
        originEdgeSlot && sourceGroup?.constraints
          ? { ...sourceGroup.constraints }
          : undefined;
      const shouldCollapseEdgeSource = Boolean(
        sourceGroup &&
          (sourceGroup.edgeBar || sourceGroup.edgeSlot) &&
          !sourceGroup.collapsed &&
          sourceGroup.activeViewId === viewId
      );
      const resolvedRect = this.#resolveInitialFloatingRect(
        sourceGroup?.id,
        originEdgeSlot,
        spec.minWidth || 260,
        spec.minHeight || 180,
        existingFloats.length,
        rect
      );
      let nextTree = closeViewByIdInTree(
        prev.rootGrid,
        viewId,
        createFallbackContentsTree,
        this.mruViewIds,
        this.#getProtectedViewIdsSet()
      );
      if (shouldCollapseEdgeSource && sourceGroup) {
        nextTree = setGroupCollapsedInTree(nextTree, sourceGroup.id, true);
      }
      const maxZ = existingFloats.reduce(
        (m, f) => Math.max(m, f.zOrder || 0),
        0
      );

      const newFloat: RedDokiaFloatingGroup = {
        id: `float_${viewId}_${Date.now().toString(36)}`,
        left: resolvedRect.left,
        top: resolvedRect.top,
        width: resolvedRect.width,
        height: resolvedRect.height,
        views: [viewId],
        activeViewId: viewId,
        zOrder: maxZ + 1,
        ...(originEdgeSlot ? { originEdgeSlot } : {}),
        ...(originEdgeSize !== undefined ? { originEdgeSize } : {}),
        ...(originEdgeConstraints ? { originEdgeConstraints } : {}),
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
  }

  public floatGroup(groupId: string, rect?: Partial<RedDokiaRect>): void {
    const grp = findGroupByIdInTree(this.layoutState.rootGrid, groupId);
    if (!grp || grp.locked || grp.edgeBar || grp.edgeSlot || grp.views.length === 0) {
      return;
    }
    const viewsToMove = [...grp.views];

    if (this.#popoutWindows.length > 0) {
      let nextPopouts = this.#popoutWindows;
      for (let i = 0; i < viewsToMove.length; i++) {
        nextPopouts = removeViewFromPopoutWindows(
          nextPopouts,
          viewsToMove[i],
          this.mruViewIds
        );
      }
      this.#popoutWindows = nextPopouts;
    }

    this.setLayoutState((prev) => {
      const extracted = extractGroupViewsForFloatingInTree(
        prev.rootGrid,
        groupId,
        createFallbackContentsTree
      );
      if (extracted.extractedViews.length === 0) return prev;

      const existingFloats = prev.floatingGroups || [];
      const resolvedRect = this.#resolveInitialFloatingRect(
        groupId,
        undefined,
        260,
        180,
        existingFloats.length,
        rect
      );
      const maxZ = existingFloats.reduce(
        (m, f) => Math.max(m, f.zOrder || 0),
        0
      );

      const newFloat: RedDokiaFloatingGroup = {
        id: `float_grp_${groupId}_${Date.now().toString(36)}`,
        left: resolvedRect.left,
        top: resolvedRect.top,
        width: resolvedRect.width,
        height: resolvedRect.height,
        views: extracted.extractedViews,
        activeViewId: extracted.extractedActiveViewId,
        zOrder: maxZ + 1,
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
  }

  #resolveRedockTargetGroupId(
    rootGrid: RedDokiaLayoutNode,
    explicitTargetGroupId?: string,
    activeGroupId?: string
  ): string | undefined {
    if (explicitTargetGroupId) return explicitTargetGroupId;
    if (activeGroupId) {
      const activeGroup = findGroupByIdInTree(rootGrid, activeGroupId);
      if (
        activeGroup &&
        !activeGroup.edgeBar &&
        !activeGroup.edgeSlot &&
        !activeGroup.locked
      ) {
        return activeGroup.id;
      }
    }
    const allGroups = listAllGroupsInTree(rootGrid);
    const contentsGroup =
      allGroups.find(
        (group) =>
          !group.edgeBar &&
          !group.edgeSlot &&
          !group.locked &&
          group.isContentsRootGroup
      ) ||
      allGroups.find(
        (group) => !group.edgeBar && !group.edgeSlot && !group.locked
      );
    return contentsGroup?.id;
  }

  public getEdgeSlotRestoreConfig(
    slot: RedDokiaEdgeSlot,
    snapshotSize?: number,
    snapshotConstraints?: RedDokiaNodeConstraints
  ): EdgeSlotRestoreConfig | undefined {
    return this.#resolveEdgeSlotRestoreConfig(
      slot,
      snapshotSize,
      snapshotConstraints
    );
  }

  #resolveEdgeSlotRestoreConfig(
    slot: RedDokiaEdgeSlot,
    snapshotSize?: number,
    snapshotConstraints?: RedDokiaNodeConstraints
  ): EdgeSlotRestoreConfig | undefined {
    const initial = this.#initialEdgeSlotConfigs.get(slot);
    const size = snapshotSize ?? initial?.size;
    const constraints = snapshotConstraints ?? initial?.constraints;
    if (size === undefined && !constraints) return undefined;
    return {
      ...(size !== undefined ? { size } : {}),
      ...(constraints ? { constraints: { ...constraints } } : {}),
    };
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

      if (!targetGroupId && host?.originEdgeSlot) {
        const edgeSlot = host.originEdgeSlot;
        const docked = dockViewToEdgeSlotInTree(
          prev.rootGrid,
          viewId,
          edgeSlot,
          this.getFallbackTreeFactory(),
          undefined,
          this.#resolveEdgeSlotRestoreConfig(
            edgeSlot,
            host.originEdgeSize,
            host.originEdgeConstraints
          )
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId || prev.activeGroupId,
          rootGrid: docked.rootGrid,
          floatingGroups: nextFloats,
        };
      }

      const resolvedTargetId = this.#resolveRedockTargetGroupId(
        prev.rootGrid,
        targetGroupId,
        prev.activeGroupId
      );
      const opened = openViewInContentsGroupInTree(
        prev.rootGrid,
        viewId,
        this.getFallbackTreeFactory(),
        resolvedTargetId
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
      let destGroupId: string | null = null;
      if (!targetGroupId && floatGrp.originEdgeSlot) {
        const edgeSlot = floatGrp.originEdgeSlot;
        const restoreOpts = this.#resolveEdgeSlotRestoreConfig(
          edgeSlot,
          floatGrp.originEdgeSize,
          floatGrp.originEdgeConstraints
        );
        for (let i = 0; i < floatGrp.views.length; i++) {
          const docked = dockViewToEdgeSlotInTree(
            nextTree,
            floatGrp.views[i],
            edgeSlot,
            this.getFallbackTreeFactory(),
            undefined,
            restoreOpts
          );
          nextTree = docked.rootGrid;
          if (docked.activeGroupId) destGroupId = docked.activeGroupId;
        }
      } else {
        destGroupId = this.#resolveRedockTargetGroupId(
          prev.rootGrid,
          targetGroupId,
          prev.activeGroupId
        );
        for (let i = 0; i < floatGrp.views.length; i++) {
          const opened = openViewInContentsGroupInTree(
            nextTree,
            floatGrp.views[i],
            this.getFallbackTreeFactory(),
            destGroupId
          );
          nextTree = opened.rootGrid;
          if (opened.activeGroupId) destGroupId = opened.activeGroupId;
        }
      }
      if (floatGrp.activeViewId && destGroupId) {
        nextTree = activateViewInGroupInTree(
          nextTree,
          floatGrp.activeViewId,
          destGroupId
        );
      }
      return {
        ...prev,
        activeGroupId: destGroupId || prev.activeGroupId,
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

    const hostFloatBeforePopout = (this.layoutState.floatingGroups || []).find(
      (fg) => fg.views.includes(viewId)
    );
    const sourceGridBeforePopout = hostFloatBeforePopout
      ? null
      : findGroupContainingViewInTree(this.layoutState.rootGrid, viewId);
    const originEdgeSlot =
      hostFloatBeforePopout?.originEdgeSlot ?? sourceGridBeforePopout?.edgeSlot;
    const originEdgeSize = originEdgeSlot
      ? hostFloatBeforePopout?.originEdgeSize ??
        (sourceGridBeforePopout?.cachedSize || sourceGridBeforePopout?.size)
      : undefined;
    const originEdgeConstraints = originEdgeSlot
      ? hostFloatBeforePopout?.originEdgeConstraints
        ? { ...hostFloatBeforePopout.originEdgeConstraints }
        : sourceGridBeforePopout?.constraints
          ? { ...sourceGridBeforePopout.constraints }
          : undefined
      : undefined;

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
          ...(originEdgeSlot ? { originEdgeSlot } : {}),
          ...(originEdgeSize !== undefined ? { originEdgeSize } : {}),
          ...(originEdgeConstraints ? { originEdgeConstraints } : {}),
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

      const sourceGroup = hostFl
        ? null
        : findGroupContainingViewInTree(prev.rootGrid, viewId);
      const shouldCollapseEdgeSource = Boolean(
        sourceGroup &&
          (sourceGroup.edgeBar || sourceGroup.edgeSlot) &&
          !sourceGroup.collapsed &&
          sourceGroup.activeViewId === viewId
      );
      let nextTree = closeViewByIdInTree(
        prev.rootGrid,
        viewId,
        createFallbackContentsTree,
        this.mruViewIds,
        this.#getProtectedViewIdsSet()
      );
      if (shouldCollapseEdgeSource && sourceGroup) {
        nextTree = setGroupCollapsedInTree(nextTree, sourceGroup.id, true);
      }

      return {
        ...prev,
        rootGrid: nextTree,
        floatingGroups: nextFloats,
      };
    });
  }

  public popoutGroup(
    groupId: string,
    size?: { width?: number; height?: number }
  ): void {
    const floatGrp = (this.layoutState.floatingGroups || []).find(
      (fg) => fg.id === groupId
    );
    const gridGrp = findGroupByIdInTree(this.layoutState.rootGrid, groupId);

    const viewsList = floatGrp
      ? [...floatGrp.views]
      : gridGrp && !gridGrp.locked && !gridGrp.edgeBar && !gridGrp.edgeSlot
        ? [...gridGrp.views]
        : [];
    if (viewsList.length === 0) return;

    const activeVid =
      (floatGrp ? floatGrp.activeViewId : gridGrp?.activeViewId) ||
      viewsList[0];
    const originEdgeSlot = floatGrp?.originEdgeSlot;
    const originEdgeSize = floatGrp?.originEdgeSize;
    const originEdgeConstraints = floatGrp?.originEdgeConstraints
      ? { ...floatGrp.originEdgeConstraints }
      : undefined;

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
          ...(originEdgeSlot ? { originEdgeSlot } : {}),
          ...(originEdgeSize !== undefined ? { originEdgeSize } : {}),
          ...(originEdgeConstraints ? { originEdgeConstraints } : {}),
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
      const protectedSet = this.#getProtectedViewIdsSet();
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
  }

  public redockPopoutGroup(
    popoutIdOrViewId: string,
    targetGroupId?: string
  ): void {
    const popEntry = this.popoutWindows.find((p) => {
      if ((p.id || p.viewId) === popoutIdOrViewId) return true;
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      return list.includes(popoutIdOrViewId);
    });
    const viewsToRedock = popEntry
      ? popEntry.views && popEntry.views.length > 0
        ? popEntry.views
        : [popEntry.viewId]
      : [popoutIdOrViewId];
    const activeToRestore = popEntry?.viewId || popoutIdOrViewId;
    const originEdgeSlot = popEntry?.originEdgeSlot;

    this.setPopoutWindows((prev) =>
      prev.filter(
        (p) =>
          p !== popEntry &&
          (p.id || p.viewId) !== popoutIdOrViewId &&
          p.viewId !== popoutIdOrViewId
      )
    );

    this.setLayoutState((prev) => {
      let nextTree = prev.rootGrid;
      let destGroupId: string | null = null;
      if (!targetGroupId && originEdgeSlot) {
        const restoreOpts = this.#resolveEdgeSlotRestoreConfig(
          originEdgeSlot,
          popEntry?.originEdgeSize,
          popEntry?.originEdgeConstraints
        );
        for (let i = 0; i < viewsToRedock.length; i++) {
          const docked = dockViewToEdgeSlotInTree(
            nextTree,
            viewsToRedock[i],
            originEdgeSlot,
            this.getFallbackTreeFactory(),
            undefined,
            restoreOpts
          );
          nextTree = docked.rootGrid;
          if (docked.activeGroupId) destGroupId = docked.activeGroupId;
        }
      } else {
        destGroupId = this.#resolveRedockTargetGroupId(
          prev.rootGrid,
          targetGroupId,
          prev.activeGroupId
        );
        for (let i = 0; i < viewsToRedock.length; i++) {
          const opened = openViewInContentsGroupInTree(
            nextTree,
            viewsToRedock[i],
            this.getFallbackTreeFactory(),
            destGroupId
          );
          nextTree = opened.rootGrid;
          if (opened.activeGroupId) destGroupId = opened.activeGroupId;
        }
      }
      if (destGroupId) {
        nextTree = activateViewInGroupInTree(
          nextTree,
          activeToRestore,
          destGroupId
        );
      }
      return {
        ...prev,
        activeGroupId: destGroupId || prev.activeGroupId,
        rootGrid: nextTree,
      };
    });
  }

  public redockPopoutView(viewId: string, targetGroupId?: string): void {
    const popEntry = this.popoutWindows.find((p) => {
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      return list.includes(viewId);
    });
    const originEdgeSlot = popEntry?.originEdgeSlot;

    this.setPopoutWindows((prev) =>
      removeViewFromPopoutWindows(prev, viewId, this.mruViewIds)
    );
    this.setLayoutState((prev) => {
      if (!targetGroupId && originEdgeSlot) {
        const docked = dockViewToEdgeSlotInTree(
          prev.rootGrid,
          viewId,
          originEdgeSlot,
          this.getFallbackTreeFactory(),
          undefined,
          this.#resolveEdgeSlotRestoreConfig(
            originEdgeSlot,
            popEntry?.originEdgeSize,
            popEntry?.originEdgeConstraints
          )
        );
        return {
          ...prev,
          activeGroupId: docked.activeGroupId || prev.activeGroupId,
          rootGrid: docked.rootGrid,
        };
      }
      const resolvedTargetId = this.#resolveRedockTargetGroupId(
        prev.rootGrid,
        targetGroupId,
        prev.activeGroupId
      );
      const opened = openViewInContentsGroupInTree(
        prev.rootGrid,
        viewId,
        this.getFallbackTreeFactory(),
        resolvedTargetId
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

  public moveViewToEdgeSlot(
    viewId: string,
    targetSlot: RedDokiaEdgeSlot
  ): void {
    this.setLayoutState((prev) => {
      const sourceGroup = findGroupContainingViewInTree(prev.rootGrid, viewId);
      if (sourceGroup?.edgeSlot === targetSlot) {
        return prev;
      }

      const shouldCollapseSource = Boolean(
        sourceGroup &&
          (sourceGroup.edgeBar || sourceGroup.edgeSlot) &&
          !sourceGroup.collapsed &&
          sourceGroup.activeViewId === viewId
      );

      const docked = dockViewToEdgeSlotInTree(
        prev.rootGrid,
        viewId,
        targetSlot,
        createFallbackContentsTree,
        undefined,
        this.#resolveEdgeSlotRestoreConfig(targetSlot)
      );
      let nextTree = docked.rootGrid;
      if (
        shouldCollapseSource &&
        sourceGroup &&
        sourceGroup.id !== docked.activeGroupId
      ) {
        nextTree = setGroupCollapsedInTree(nextTree, sourceGroup.id, true);
      }

      const nextFloatingGroups = removeViewFromFloatingGroups(
        prev.floatingGroups,
        viewId
      );

      return {
        ...prev,
        activeGroupId: docked.activeGroupId || prev.activeGroupId,
        rootGrid: nextTree,
        floatingGroups: nextFloatingGroups,
      };
    });
  }

  public setEdgeBarLabelsVisible(visible: boolean): void {
    const nextVal = Boolean(visible);
    if (Boolean(this.layoutState.edgeBars.showLabels) === nextVal) return;
    this.setLayoutState((prev) => ({
      ...prev,
      edgeBars: {
        ...prev.edgeBars,
        showLabels: nextVal,
      },
    }));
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
          closable,
          dirty,
          pinned,
          minWidth,
          maxWidth,
          minHeight,
          maxHeight,
          params,
        } = opts;

        if (component) {
          const existing = this.getViewsMap().get(viewId);
          this.#dynamicRegisteredSchemas.set(viewId, {
            ...(existing || { id: viewId, title: title || viewId }),
            ...opts,
            id: viewId,
            title: title || existing?.title || viewId,
          });
          this.#dynamicSchemasVersion += 1;
        }

        const hasMetadataPatch =
          templateId !== undefined ||
          title !== undefined ||
          icon !== undefined ||
          badge !== undefined ||
          closable !== undefined ||
          dirty !== undefined ||
          pinned !== undefined ||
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
            if (closable !== undefined) patchToMerge.closable = closable;
            if (dirty !== undefined) patchToMerge.dirty = dirty;
            if (pinned !== undefined) patchToMerge.pinned = pinned;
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
                ? { ...fg, activeViewId: viewId }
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

          const opened = openViewInContentsGroupInTree(
            prev.rootGrid,
            viewId,
            this.getFallbackTreeFactory(),
            targetGroupId || prev.activeGroupId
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
            let nextTree = prev.rootGrid;
            if (patch.pinned !== undefined) {
              const hostGrp = findGroupContainingViewInTree(prev.rootGrid, viewId);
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
          }
        );
      },

      registerView: (spec, options) => {
        const {
          id,
          templateId,
          title,
          icon,
          badge,
          closable,
          dirty,
          pinned,
          minWidth,
          maxWidth,
          minHeight,
          maxHeight,
          params,
        } = spec;
        this.#dynamicRegisteredSchemas.set(id, spec);
        this.#dynamicSchemasVersion++;
        if (options?.open) {
          this.controller.openView(id, {
            targetGroupId: options.targetGroupId,
            templateId,
            title,
            icon,
            badge,
            closable,
            dirty,
            pinned,
            minWidth,
            maxWidth,
            minHeight,
            maxHeight,
            params,
          });
        } else {
          this.#syncEverMountedViews();
          this.notify();
        }
      },

      togglePinView: (viewId: string) => {
        const currentSchema = this.getViewsMap().get(viewId);
        const nextPinned = !currentSchema?.pinned;
        this.controller.updateView(viewId, {
          pinned: nextPinned,
        });
      },

      closeView: (viewId: string) => {
        this.requestCloseView(viewId);
      },

      closeOtherViews: (groupId: string, keepViewId: string) => {
        const protectedSet = this.#getProtectedViewIdsSet();
        const targetGroupId =
          groupId ||
          findGroupContainingViewInTree(this.layoutState.rootGrid, keepViewId)?.id ||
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
        const protectedSet = this.#getProtectedViewIdsSet();
        const targetGroupId =
          groupId ||
          findGroupContainingViewInTree(this.layoutState.rootGrid, pivotViewId)?.id ||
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
        const protectedSet = this.#getProtectedViewIdsSet();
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
        const protectedSet = this.#getProtectedViewIdsSet();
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

      splitGroup: (
        groupId: string | undefined,
        direction: RedDokiaLayoutOrientation,
        newViewId?: string
      ) => {
        const grp = groupId
          ? findGroupByIdInTree(this.layoutState.rootGrid, groupId)
          : this.getActiveGroup();
        if (!grp || grp.locked) return;
        const viewToMove =
          newViewId ||
          grp.activeViewId ||
          grp.views[grp.views.length - 1];
        if (!viewToMove) return;
        const zone: 'right' | 'bottom' =
          direction === 'horizontal' ? 'right' : 'bottom';
        this.splitGroupWithView(grp.id, viewToMove, zone);
      },

      dockViewToGroup: (
        viewId: string,
        targetGroupId: string,
        zone: RedDokiaDockZone
      ) => {
        this.setLayoutState((prev) => {
          const docked = dockViewToTargetInTree(
            prev.rootGrid,
            viewId,
            targetGroupId,
            zone,
            this.getFallbackTreeFactory()
          );
          return {
            ...prev,
            activeGroupId: docked.activeGroupId,
            rootGrid: docked.rootGrid,
          };
        });
      },

      floatView: (viewId: string, rect?: Partial<RedDokiaRect>) => {
        this.floatView(viewId, rect);
      },

      floatGroup: (groupId?: string, rect?: Partial<RedDokiaRect>) => {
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

      popoutView: (viewId: string, rect?: Partial<RedDokiaRect>) => {
        this.popoutView(viewId, rect);
      },

      popoutGroup: (groupId?: string, rect?: Partial<RedDokiaRect>) => {
        const targetId = groupId || this.layoutState.activeGroupId;
        this.popoutGroup(targetId, rect);
      },

      getPopoutViewIds: () => this.#getAllPopoutViewIds(),

      redockPopoutView: (viewId: string, targetGroupId?: string) => {
        this.redockPopoutView(viewId, targetGroupId);
      },

      redockPopoutGroup: (popoutIdOrViewId: string, targetGroupId?: string) => {
        this.redockPopoutGroup(popoutIdOrViewId, targetGroupId);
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

      toggleCollapseGroup: (groupId: string) => {
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleNodeCollapseInTree(prev.rootGrid, groupId),
        }));
      },

      toggleLockGroup: (groupId?: string) => {
        const targetId = groupId || this.layoutState.activeGroupId;
        this.setLayoutState((prev) => ({
          ...prev,
          rootGrid: toggleGroupLockStateInTree(prev.rootGrid, targetId),
        }));
      },

      toggleEdgeSlot: (slot: RedDokiaEdgeSlot) => {
        this.toggleEdgeSlot(slot);
      },

      toggleEdgeBar: (edge: 'left' | 'right' | 'bottom') => {
        this.toggleEdgeBar(edge);
      },

      moveViewToEdgeSlot: (viewId: string, slot: RedDokiaEdgeSlot) => {
        this.moveViewToEdgeSlot(viewId, slot);
      },

      setEdgeBarLabelsVisible: (visible: boolean) => {
        this.setEdgeBarLabelsVisible(visible);
      },

      toggleMaximizeGroup: (groupId?: string) => {
        this.toggleMaximizeGroup(groupId);
      },

      resetLayout: () => {
        this.resetLayout();
      },

      setLayout: (layout: RedDokiaLayoutSchema) => {
        this.setLayout(layout);
      },

      startExternalDrag: (event, options) => {
        this.#externalDragStarter?.(event, options);
      },

      setTheme: (themeId: RedDokiaThemeId) => {
        this.setLayoutState(
          (prev) => ({
            ...prev,
            themeId,
          })
        );
      },

      getTheme: () => (this.#layoutState.themeId as RedDokiaThemeId) || DEFAULT_THEME_ID,

      setLocale: (nextLocale: RedDokiaLocale) => {
        this.#localeOverride = nextLocale;
        this.notify();
      },

      getLocale: () => this.getActiveLocale(),

      setPanelShape: (shape: RedDokiaPanelShape) => {
        this.setPanelShape(shape);
      },

      getPanelShape: () => this.getActivePanelShape(),

      exportLayoutJson: () =>
        createSerializedSnapshotJson(
          this.#layoutState,
          '1',
          this.#getAllPopoutViewIds(),
          this.getFallbackTreeFactory()
        ),

      importLayoutJson: (jsonString: string) => {
        const restored = parseAndReconcileSnapshot(jsonString, {
          baseViews: this.#getBaseViewsRecord(),
          fallbackTreeFactory: this.getFallbackTreeFactory(),
          defaultThemeId: this.#options.theme || DEFAULT_THEME_ID,
          defaultActiveGroupId: this.#layoutState.activeGroupId,
          existingState: this.#layoutState,
          hasDirectDynamicComponent: (vid) =>
            this.#dynamicRegisteredSchemas.has(vid),
        });
        if (!restored) return false;
        this.setLayoutState(restored);
        return true;
      },

      getLayoutState: () => this.#layoutState,
    };
  }

  public destroy(): void {
    this.#listeners.clear();
  }
}

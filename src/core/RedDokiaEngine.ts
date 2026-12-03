import type {
  RedDokiaController,
  RedDokiaInstance,
  RedDokiaPanelShape,
  RedDokiaPopoutWindow,
  RedDokiaProps,
  RedDokiaResizeEvent,
  RedDokiaStatusBarSchema,
  RedDokiaTheme,
  RedDokiaTopBarSchema,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from './types';
import { RedDokiaStore } from './RedDokiaStore';
import { DockOverlaysDom } from './dom/DockOverlaysDom';
import { EdgeBarDom } from './dom/EdgeBarDom';
import { FloatingLayerDom } from './dom/FloatingLayerDom';
import { GridGroupDom } from './dom/GridGroupDom';
import { PopoutWindowDom } from './dom/PopoutWindowDom';
import { SashLayerDom } from './dom/SashLayerDom';
import { StatusBarDom } from './dom/StatusBarDom';
import { TabContextMenuDom } from './dom/TabContextMenuDom';
import { TopBarDom } from './dom/TopBarDom';
import {
  type CustomIconBridge,
  applyThemeCssVars,
  safeMoveElement,
} from './dom/domUtils';
import { ensureRedDokiaStyles } from './styles/ensureRedDokiaStyles';
import { DockDragManager } from './interactions/DockDragManager';
import { FloatingWindowManager } from './interactions/FloatingWindowManager';
import { SashResizeManager } from './interactions/SashResizeManager';

/**
 * @internal
 * Optional adapter bridge used by host UI frameworks (React, Vue, Svelte) to observe engine sync passes and render custom slots/icons.
 *
 * @ko React, Vue, Svelte 등 호스트 UI 프레임워크 어댑터가 엔진 동기화 패스를 관찰하고 커스텀 슬롯 및 아이콘을 연결하기 위해 사용하는 브릿지 인터페이스입니다.
 */
interface RedDokiaAdapterBridge {
  hasTopBarLeft?: (renderer?: unknown) => boolean;
  hasTopBarRight?: (renderer?: unknown) => boolean;
  hasStatusBarLeft?: (renderer?: unknown) => boolean;
  hasStatusBarRight?: (renderer?: unknown) => boolean;
  hasEmptyContents?: (renderer?: unknown) => boolean;
  hasGroupActions?: (renderer?: unknown) => boolean;
  customIconBridge?: CustomIconBridge;
  mountDynamicComponent?: (
    comp: unknown,
    container: HTMLElement,
    initialProps: RedDokiaViewRenderProps
  ) => RedDokiaViewLifecycle | (() => void) | void;
  onSync?: () => void;
}

interface MountedVanillaViewEntry {
  viewId: string;
  cleanup: (() => void) | null;
  update: ((ctx: RedDokiaViewRenderProps) => void) | null;
}

/**
 * @internal
 * Emits a developer warning when a mounted host container has a positive width but `0px` height.
 *
 * @ko 호스트 컨테이너에 너비는 있으나 높이가 `0px`일 때 해결 방법을 안내하는 개발자 경고를 출력합니다.
 */
export function checkZeroHeightContainerWarning(
  width: number,
  height: number
): boolean {
  if (width > 0 && height === 0) {
    console.warn(
      `[RedDokia] Host container has 0px height (width: ${Math.round(width)}px, height: 0px). Ensure the parent element has an explicit height (e.g., style="height: 100vh" or flex: 1).`
    );
    return true;
  }
  return false;
}

/**
 * Declaration merging so `RedDokia` directly exposes all {@link RedDokiaController} methods at the top level.
 *
 * @ko `RedDokia` 인스턴스에서 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있도록 선언 병합합니다.
 */
export interface RedDokia extends RedDokiaController {}

/**
 * Complete Zero-Dependency Vanilla TypeScript DOM Engine for RedDokia.
 * Manages the workbench shell, persistent view host DOM nodes, 120fps interactions, and lifecycle callbacks.
 *
 * @ko 외부 프레임워크 의존성 없이 전체 RedDokia 워크벤치 DOM 트리, 영구 뷰 호스트 컨테이너(`hostEl`), 120fps 인터랙션 및 생명주기를 통합 관리하는 코어 엔진 클래스입니다.
 */
export class RedDokia implements RedDokiaInstance {
  readonly #store: RedDokiaStore;
  readonly #controller: RedDokiaController;
  readonly #rootElement: HTMLDivElement;
  readonly #mainAreaElement: HTMLDivElement;
  readonly #gridElement: HTMLElement;
  readonly #parkingFrameElement: HTMLDivElement;

  #hostContainer: HTMLElement;
  #bridge?: RedDokiaAdapterBridge;

  #sashManager: SashResizeManager;
  #floatingManager: FloatingWindowManager;
  #dragManager: DockDragManager;

  #topBarDom: TopBarDom;
  #leftEdgeBarDom: EdgeBarDom;
  #rightEdgeBarDom: EdgeBarDom;
  #gridGroupDom: GridGroupDom;
  #floatingLayerDom: FloatingLayerDom;
  #sashLayerDom: SashLayerDom;
  #dockOverlaysDom: DockOverlaysDom;
  #contextMenuDom: TabContextMenuDom;
  #statusBarDom: StatusBarDom;
  #popoutWindowDom: PopoutWindowDom;

  #viewHostElements: Map<string, HTMLDivElement> = new Map();
  #viewRenderContexts: Map<string, RedDokiaViewRenderProps> = new Map();
  #mountedVanillaViews: Map<string, MountedVanillaViewEntry> = new Map();
  #prevViewSizes: Map<string, string> = new Map();
  #activePlacedIds: Set<string> = new Set();
  #floatingViewIds: Set<string> = new Set();
  #popoutViewLookup: Map<string, RedDokiaPopoutWindow> = new Map();
  #lastAppliedTheme: RedDokiaTheme | null = null;
  #lastAppliedStyle: unknown = undefined;
  #lastAppliedPanelShape: RedDokiaPanelShape | null = null;

  #resizeObserver: ResizeObserver | null = null;
  #unsubscribeStore: () => void;
  #destroyed = false;

  /**
   * Creates and mounts a new RedDokia docking workbench instance inside `container`.
   * @ko 지정한 호스트 `container` 엘리먼트 내부에 새로운 RedDokia 도킹 워크벤치 인스턴스를 생성하고 마운트합니다.
   *
   * @param container - Host DOM container element (`HTMLElement`) with an explicit width and height
   * @ko @param container - 명시적인 너비와 높이를 가진 호스트 DOM 컨테이너 엘리먼트 (`HTMLElement`)
   * @param options - Workbench configuration props (`views`, `layout`, `theme`, `locale`, etc.)
   * @ko @param options - 워크벤치 설정 옵션 (`views`, `layout`, `theme`, `locale` 등)
   */
  constructor(container: HTMLElement, options: RedDokiaProps);
  /** @internal */
  constructor(
    container: HTMLElement,
    options: RedDokiaProps,
    bridge?: RedDokiaAdapterBridge
  );
  constructor(
    container: HTMLElement,
    options: RedDokiaProps,
    bridge?: RedDokiaAdapterBridge
  ) {
    ensureRedDokiaStyles(container?.ownerDocument, {
      disabled: options.injectStyles === false,
      nonce: options.styleNonce,
    });
    this.#hostContainer = container;
    this.#bridge = bridge;
    this.#store = new RedDokiaStore(options);
    this.#controller = this.#store.controller;
    Object.assign(this, this.#controller);

    this.#rootElement = document.createElement('div');
    this.#rootElement.className = `reddokia-root${
      options.className ? ` ${options.className}` : ''
    }`;
    this.#rootElement.style.width = '100%';
    this.#rootElement.style.height = '100%';
    this.#rootElement.style.flex = '1 1 0%';
    this.#rootElement.style.minWidth = '0';
    this.#rootElement.style.minHeight = '0';
    this.#rootElement.style.display = 'flex';
    this.#rootElement.style.flexDirection = 'column';
    this.#rootElement.style.position = 'relative';
    this.#rootElement.style.overflow = 'hidden';
    this.#rootElement.addEventListener('pointerdown', () => {
      let changed = false;
      if (this.#store.contextMenu) {
        this.#store.contextMenu = null;
        changed = true;
      }
      this.#topBarDom.closeMenuDropdown();
      this.#gridGroupDom.closeOverflowDropdown();
      if (changed) {
        this.#store.notify();
      }
    });

    this.#mainAreaElement = document.createElement('div');
    this.#mainAreaElement.className = 'rd-main-area';
    this.#mainAreaElement.style.flex = '1 1 0%';
    this.#mainAreaElement.style.minWidth = '0';
    this.#mainAreaElement.style.minHeight = '0';
    this.#mainAreaElement.style.display = 'flex';
    this.#mainAreaElement.style.position = 'relative';
    this.#mainAreaElement.style.overflow = 'hidden';

    this.#gridElement = document.createElement('main');
    this.#gridElement.className = 'rd-grid-container';
    this.#gridElement.style.flex = '1 1 0%';
    this.#gridElement.style.minWidth = '0';
    this.#gridElement.style.minHeight = '0';
    this.#gridElement.style.position = 'relative';
    this.#gridElement.style.overflow = 'visible';
    this.#gridElement.setAttribute('aria-label', 'Workspace docking grid');

    this.#parkingFrameElement = document.createElement('div');
    this.#parkingFrameElement.setAttribute('aria-hidden', 'true');
    this.#parkingFrameElement.style.display = 'none';

    this.#mainAreaElement.appendChild(this.#gridElement);
    this.#rootElement.appendChild(this.#mainAreaElement);
    this.#rootElement.appendChild(this.#parkingFrameElement);
    this.#hostContainer.appendChild(this.#rootElement);

    this.#sashManager = new SashResizeManager(this.#store);
    this.#floatingManager = new FloatingWindowManager(this.#store);
    this.#dragManager = new DockDragManager(
      this.#store,
      () => this.#rootElement,
      () => this.#gridElement,
      (solvedGeom) => {
        if (!this.#destroyed) {
          const geom = solvedGeom ?? this.#store.solveGeometry();
          this.#dockOverlaysDom.sync(geom, this.#dragManager.dragSession);
        }
      }
    );
    this.#store.setExternalDragStarter((event, dragOptions) => {
      this.#dragManager.startExternalDragSession(event, dragOptions);
    });
    this.#gridElement.addEventListener('dragover', (ev) => {
      this.#dragManager.handleNativeDragOver(ev);
    });
    this.#gridElement.addEventListener('dragleave', (ev) => {
      this.#dragManager.handleNativeDragLeave(ev);
    });
    this.#gridElement.addEventListener('drop', (ev) => {
      this.#dragManager.handleNativeDrop(ev);
    });

    const getOrCreateHost = (viewId: string) =>
      this.#getOrCreateViewHostElement(viewId);

    const customIconBridge = bridge?.customIconBridge;
    const mountDynamicComponent = bridge?.mountDynamicComponent;
    this.#topBarDom = new TopBarDom(
      this.#store,
      this.#rootElement,
      mountDynamicComponent,
      customIconBridge
    );
    this.#leftEdgeBarDom = new EdgeBarDom(
      'left',
      this.#store,
      this.#mainAreaElement,
      customIconBridge,
      this.#dragManager
    );
    this.#rightEdgeBarDom = new EdgeBarDom(
      'right',
      this.#store,
      this.#mainAreaElement,
      customIconBridge,
      this.#dragManager
    );
    this.#gridGroupDom = new GridGroupDom(
      this.#store,
      this.#gridElement,
      this.#dragManager,
      getOrCreateHost,
      customIconBridge,
      mountDynamicComponent
    );
    this.#floatingLayerDom = new FloatingLayerDom(
      this.#store,
      this.#gridElement,
      this.#floatingManager,
      this.#dragManager,
      getOrCreateHost,
      customIconBridge
    );
    this.#sashLayerDom = new SashLayerDom(
      this.#store,
      this.#gridElement,
      this.#sashManager
    );
    this.#dockOverlaysDom = new DockOverlaysDom(
      this.#store,
      this.#rootElement,
      this.#gridElement
    );
    this.#contextMenuDom = new TabContextMenuDom(
      this.#store,
      this.#rootElement,
      customIconBridge
    );
    this.#statusBarDom = new StatusBarDom(
      this.#store,
      this.#rootElement,
      mountDynamicComponent
    );
    this.#popoutWindowDom = new PopoutWindowDom(
      this.#store,
      getOrCreateHost,
      this.#parkingFrameElement
    );

    // Sync shell bars before measuring gridElement so getBoundingClientRect reflects the remaining flex stage
    const initTheme = this.#store.getActiveTheme();
    const initStyle = this.#store.options.style as
      | Record<string, unknown>
      | undefined;
    applyThemeCssVars(this.#rootElement, initTheme, initStyle);
    this.#lastAppliedTheme = initTheme;
    this.#lastAppliedStyle = initStyle;
    const initPanelShape = this.#store.getActivePanelShape();
    this.#rootElement.setAttribute('data-reddokia-panel-shape', initPanelShape);
    this.#lastAppliedPanelShape = initPanelShape;
    const initTopBar = this.#store.getActiveTopBarSchema();
    this.#topBarDom.sync(
      Boolean(this.#bridge?.hasTopBarRight?.(initTopBar?.right)),
      Boolean(this.#bridge?.hasTopBarLeft?.(initTopBar?.left))
    );
    this.#leftEdgeBarDom.sync(this.#gridElement);
    this.#rightEdgeBarDom.sync(null);
    const initStatusBar = this.#store.getActiveStatusBarSchema();
    this.#statusBarDom.sync(
      Boolean(this.#bridge?.hasStatusBarRight?.(initStatusBar?.right)),
      Boolean(this.#bridge?.hasStatusBarLeft?.(initStatusBar?.left))
    );

    this.#setupResizeObserver();

    this.#unsubscribeStore = this.#store.subscribe(() => {
      this.#syncAll();
    });

    this.#syncAll();

    this.#store.options.onReady?.(this.#controller);

    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (this.#destroyed) return;
        const { width, height } = this.#hostContainer.getBoundingClientRect();
        checkZeroHeightContainerWarning(width, height);
      });
    }
  }

  /**
   * Imperative controller API for inspecting and mutating the workbench state.
   * @ko 워크벤치 상태를 조회하고 제어하는 명령형 컨트롤러 API.
   */
  public get controller(): RedDokiaController {
    return this.#controller;
  }

  /**
   * Root `.reddokia-root` DOM element created inside the host container.
   * @ko 호스트 컨테이너 내부에 생성된 루트 `.reddokia-root` DOM 엘리먼트.
   */
  public get rootElement(): HTMLDivElement {
    return this.#rootElement;
  }

  #setupResizeObserver(): void {
    const { width, height } = this.#gridElement.getBoundingClientRect();
    if (width > 0 && height > 0) {
      this.#store.setContainerSize(Math.round(width), Math.round(height));
    }

    if (typeof ResizeObserver !== 'undefined') {
      this.#resizeObserver = new ResizeObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          const { width: crW, height: crH } = entries[i].contentRect;
          if (crW > 0 && crH > 0) {
            this.#store.setContainerSize(Math.round(crW), Math.round(crH));
          }
        }
      });
      this.#resizeObserver.observe(this.#gridElement);
    }
  }

  #getOrCreateViewHostElement(viewId: string): HTMLDivElement {
    let hostEl = this.#viewHostElements.get(viewId);
    if (!hostEl) {
      hostEl = document.createElement('div');
      hostEl.id = `rd-tabpanel-${viewId}`;
      hostEl.setAttribute('role', 'tabpanel');
      hostEl.setAttribute('data-view-host', viewId);
      hostEl.className = 'rd-view-host';
      hostEl.style.width = '100%';
      hostEl.style.height = '100%';
      hostEl.style.flex = '1 1 0%';
      hostEl.style.minWidth = '0';
      hostEl.style.minHeight = '0';
      hostEl.style.position = 'relative';
      this.#parkingFrameElement.appendChild(hostEl);
      this.#viewHostElements.set(viewId, hostEl);
    }
    return hostEl;
  }

  /**
   * Returns the persistent `HTMLElement` host container for a mounted view ID, or `null` if not yet mounted.
   * @ko 마운트된 특정 뷰 ID의 영구 `HTMLElement` 호스트 컨테이너를 반환합니다 (미마운트 시 `null`).
   *
   * @param viewId - Target view identifier
   * @ko @param viewId - 조회할 대상 뷰 ID
   * @returns Persistent `div.rd-view-host` element, or `null`
   * @ko @returns 영구 `div.rd-view-host` 엘리먼트 (미마운트 시 `null`)
   */
  public getViewHostElement(viewId: string): HTMLElement | null {
    return this.#viewHostElements.get(viewId) ?? null;
  }

  /** @internal */
  public getMountedViewEntries(): Array<{
    viewId: string;
    hostEl: HTMLElement;
    renderProps: RedDokiaViewRenderProps;
  }> {
    const out: Array<{
      viewId: string;
      hostEl: HTMLElement;
      renderProps: RedDokiaViewRenderProps;
    }> = [];
    for (const viewId of this.#store.everMountedViewIds) {
      const hostEl = this.#viewHostElements.get(viewId);
      const renderProps = this.#viewRenderContexts.get(viewId);
      if (hostEl && renderProps) {
        out.push({ viewId, hostEl, renderProps });
      }
    }
    return out;
  }

  /** @internal */
  public getActiveTopBarSchema(): RedDokiaTopBarSchema | null {
    return this.#store.getActiveTopBarSchema();
  }

  /** @internal */
  public getActiveStatusBarSchema(): RedDokiaStatusBarSchema | null {
    return this.#store.getActiveStatusBarSchema();
  }

  /** @internal */
  public getActiveEmptyContentsRenderer(): unknown {
    return this.#store.getActiveEmptyContentsRenderer();
  }

  /** @internal */
  public getCustomEmptyContentsSlots(): ReadonlyMap<string, HTMLElement> {
    return this.#gridGroupDom.customEmptyContentsSlots;
  }

  /** @internal */
  public getCustomGroupActionsSlots() {
    return this.#gridGroupDom.customGroupActionsSlots;
  }

  /** @internal */
  public getCustomTopBarLeftElement(): HTMLElement | null {
    return this.#topBarDom.getCustomLeftSlotElement();
  }

  /** @internal */
  public getCustomTopBarRightElement(): HTMLElement | null {
    return this.#topBarDom.getCustomRightSlotElement();
  }

  /** @internal */
  public getCustomStatusBarLeftElement(): HTMLElement | null {
    return this.#statusBarDom.getCustomLeftSlotElement();
  }

  /** @internal */
  public getCustomStatusBarRightElement(): HTMLElement | null {
    return this.#statusBarDom.getCustomRightSlotElement();
  }

  /**
   * Updates workbench props dynamically without destroying or remounting views.
   * @ko 뷰 언마운트 없이 워크벤치 설정 옵션을 동적으로 갱신합니다.
   *
   * @param nextOptions - Partial `RedDokiaProps` patch to apply
   * @ko @param nextOptions - 동적으로 갱신할 부분 `RedDokiaProps` 옵션 객체
   */
  public setOptions(nextOptions: Partial<RedDokiaProps>): void {
    if (this.#destroyed) return;
    if (nextOptions.className !== undefined) {
      this.#rootElement.className = `reddokia-root${
        nextOptions.className ? ` ${nextOptions.className}` : ''
      }`;
    }
    this.#store.updateOptions(nextOptions);
  }

  #syncAll(): void {
    if (this.#destroyed) return;

    const theme = this.#store.getActiveTheme();
    const inlineStyle = this.#store.options.style as
      | Record<string, unknown>
      | undefined;
    if (
      theme !== this.#lastAppliedTheme ||
      inlineStyle !== this.#lastAppliedStyle
    ) {
      applyThemeCssVars(this.#rootElement, theme, inlineStyle);
      this.#lastAppliedTheme = theme;
      this.#lastAppliedStyle = inlineStyle;
    }

    const panelShape = this.#store.getActivePanelShape();
    if (panelShape !== this.#lastAppliedPanelShape) {
      this.#rootElement.setAttribute('data-reddokia-panel-shape', panelShape);
      this.#lastAppliedPanelShape = panelShape;
    }

    const activeTopBar = this.#store.getActiveTopBarSchema();
    this.#topBarDom.sync(
      Boolean(this.#bridge?.hasTopBarRight?.(activeTopBar?.right)),
      Boolean(this.#bridge?.hasTopBarLeft?.(activeTopBar?.left))
    );

    // Sync shell bars around gridElement before measuring and solving geometry
    const edgeGroups = this.#store.getEdgeGroups();
    this.#leftEdgeBarDom.sync(this.#gridElement, edgeGroups);
    this.#rightEdgeBarDom.sync(null, edgeGroups);
    const activeStatusBar = this.#store.getActiveStatusBarSchema();
    this.#statusBarDom.sync(
      Boolean(this.#bridge?.hasStatusBarRight?.(activeStatusBar?.right)),
      Boolean(this.#bridge?.hasStatusBarLeft?.(activeStatusBar?.left))
    );

    const gridW = this.#gridElement.clientWidth;
    const gridH = this.#gridElement.clientHeight;
    if (
      gridW > 0 &&
      gridH > 0 &&
      (this.#store.containerSize.width !== gridW ||
        this.#store.containerSize.height !== gridH)
    ) {
      this.#store.containerSize = { width: gridW, height: gridH };
    }

    const geometry = this.#store.solveGeometry();

    for (const vid of this.#store.everMountedViewIds) {
      this.#getOrCreateViewHostElement(vid);
    }

    // Evict closed dynamic views removed from everMountedViewIds
    for (const [vid, hostEl] of this.#viewHostElements) {
      if (!this.#store.everMountedViewIds.has(vid)) {
        const mountedEntry = this.#mountedVanillaViews.get(vid);
        if (mountedEntry) {
          try {
            mountedEntry.cleanup?.();
          } catch {
            // Ignore cleanup errors
          }
          this.#mountedVanillaViews.delete(vid);
        }
        hostEl.remove();
        this.#viewHostElements.delete(vid);
        this.#viewRenderContexts.delete(vid);
        this.#prevViewSizes.delete(vid);
      }
    }

    this.#gridGroupDom.sync(geometry, {
      hasCustomEmptyContents: Boolean(
        this.#bridge?.hasEmptyContents?.(
          this.#store.getActiveEmptyContentsRenderer()
        )
      ),
      hasCustomGroupActions: this.#bridge?.hasGroupActions,
    });

    this.#floatingLayerDom.sync();
    this.#popoutWindowDom.sync();

    // Park inactive view hosts in parkingFrameElement without unmounting
    const activePlacedIds = this.#activePlacedIds;
    activePlacedIds.clear();
    const groupRects = geometry.groupRects;
    for (const gid in groupRects) {
      const gRect = groupRects[gid];
      if (!gRect.collapsed && gRect.node.activeViewId) {
        activePlacedIds.add(gRect.node.activeViewId);
      }
    }
    const floatingGroups = this.#store.layoutState.floatingGroups;
    if (floatingGroups) {
      for (let i = 0; i < floatingGroups.length; i++) {
        const fg = floatingGroups[i];
        const activeVid = fg.activeViewId || fg.views[0];
        if (activeVid) activePlacedIds.add(activeVid);
      }
    }
    const popoutLookup = this.#popoutViewLookup;
    popoutLookup.clear();
    const popouts = this.#store.popoutWindows;
    for (let i = 0; i < popouts.length; i++) {
      const p = popouts[i];
      const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
      const activeVid = list.includes(p.viewId) ? p.viewId : list[0];
      if (activeVid) activePlacedIds.add(activeVid);
      for (let j = 0; j < list.length; j++) {
        popoutLookup.set(list[j], p);
      }
    }

    const floatingViewIds = this.#floatingViewIds;
    floatingViewIds.clear();
    if (floatingGroups && floatingGroups.length > 0) {
      for (let i = 0; i < floatingGroups.length; i++) {
        const fgViews = floatingGroups[i].views;
        for (let j = 0; j < fgViews.length; j++) {
          floatingViewIds.add(fgViews[j]);
        }
      }
    }

    const viewsMap = this.#store.getViewsMap();
    for (const vid of this.#store.everMountedViewIds) {
      const hostEl = this.#getOrCreateViewHostElement(vid);
      if (!activePlacedIds.has(vid)) {
        hostEl.style.display = 'none';
        safeMoveElement(this.#parkingFrameElement, hostEl);
      }

      const vRect = geometry.viewRects[vid];
      const popWin = popoutLookup.size > 0 ? popoutLookup.get(vid) : undefined;
      const spec = viewsMap.get(vid);

      const isVisible = Boolean(
        (popWin && popWin.viewId === vid) || vRect?.visible
      );
      const isPopout = Boolean(popWin);
      const isFloating = !isPopout && floatingViewIds.has(vid);
      const renderProps: RedDokiaViewRenderProps = {
        viewId: vid,
        viewSchema: spec,
        params: (spec?.params || {}) as Record<string, any>,
        groupId: popWin ? 'popout' : vRect?.groupId || null,
        active: isVisible,
        visible: isVisible,
        isFloating,
        isPopout,
        width: popWin ? popWin.width : vRect?.width || 0,
        height: popWin ? popWin.height : vRect?.height || 0,
        layoutState: this.#store.layoutState,
        geometry,
        controller: this.#controller,
      };
      this.#viewRenderContexts.set(vid, renderProps);

      let mountedEntry = this.#mountedVanillaViews.get(vid);
      if (mountedEntry) {
        if (mountedEntry.update) {
          mountedEntry.update(renderProps);
        }
      } else if (spec?.component) {
        const result = this.#bridge?.mountDynamicComponent
          ? this.#bridge.mountDynamicComponent(
              spec.component,
              hostEl,
              renderProps
            )
          : !this.#bridge && typeof spec.component === 'function'
            ? (spec.component as RedDokiaViewMountHandler)(hostEl, renderProps)
            : undefined;
        if (
          this.#bridge?.mountDynamicComponent ||
          (!this.#bridge && typeof spec.component === 'function')
        ) {
          let cleanup: (() => void) | null = null;
          let update: ((ctx: RedDokiaViewRenderProps) => void) | null = null;
          if (typeof result === 'function') {
            cleanup = result;
          } else if (result && typeof result === 'object') {
            const lc = result as RedDokiaViewLifecycle;
            update = lc.update ?? null;
            cleanup = lc.unmount ?? null;
          }
          mountedEntry = { viewId: vid, cleanup, update };
          this.#mountedVanillaViews.set(vid, mountedEntry);
        }
      }
    }

    this.#sashLayerDom.sync(geometry);
    this.#dockOverlaysDom.sync(geometry, this.#dragManager.dragSession);
    this.#contextMenuDom.sync();

    // Emit batched onViewResize once per frame for visible views whose solved dimensions changed
    const onResizeCb = this.#store.options.onViewResize;
    if (onResizeCb) {
      const viewRects = geometry.viewRects;
      let batch: Record<string, RedDokiaResizeEvent> | null = null;
      for (const vid in viewRects) {
        const vRect = viewRects[vid];
        const { visible, groupId, top, left, width, height } = vRect;
        if (!visible) continue;
        const key = `${groupId}:${width}x${height}`;
        if (this.#prevViewSizes.get(vid) !== key) {
          this.#prevViewSizes.set(vid, key);
          if (!batch) batch = {};
          batch[vid] = {
            viewId: vid,
            groupId,
            top,
            left,
            width,
            height,
            element: this.#viewHostElements.get(vid) ?? null,
          };
        }
      }
      if (batch) {
        onResizeCb(batch);
      }
    }

    this.#bridge?.onSync?.();
  }

  /**
   * Tears down all event listeners, ResizeObservers, pop-out windows, and DOM nodes created by this instance.
   * @ko 인스턴스가 생성한 모든 이벤트 리스너, ResizeObserver, 팝아웃 창 및 DOM 노드를 정리하고 파괴합니다.
   */
  public destroy(): void {
    if (this.#destroyed) return;
    this.#destroyed = true;

    this.#unsubscribeStore();
    this.#resizeObserver?.disconnect();
    this.#resizeObserver = null;

    for (const entry of this.#mountedVanillaViews.values()) {
      entry.cleanup?.();
    }
    this.#mountedVanillaViews.clear();

    this.#dragManager.destroy();
    this.#floatingManager.destroy();
    this.#sashManager.destroy();

    this.#popoutWindowDom.destroy();
    this.#contextMenuDom.destroy();
    this.#dockOverlaysDom.destroy();
    this.#sashLayerDom.destroy();
    this.#floatingLayerDom.destroy();
    this.#gridGroupDom.destroy();
    this.#leftEdgeBarDom.destroy();
    this.#rightEdgeBarDom.destroy();
    this.#topBarDom.destroy();
    this.#statusBarDom.destroy();

    this.#store.destroy();
    this.#rootElement.remove();
    this.#viewHostElements.clear();
    this.#viewRenderContexts.clear();
  }
}

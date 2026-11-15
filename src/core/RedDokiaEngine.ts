import type {
  RedDokiaController,
  RedDokiaInstance,
  RedDokiaOptions,
  RedDokiaViewLifecycle,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from './types';
import { RedDokiaStore } from './RedDokiaStore';
import { CommandPaletteDom } from './dom/CommandPaletteDom';
import { DockOverlaysDom } from './dom/DockOverlaysDom';
import { EdgeBarDom } from './dom/EdgeBarDom';
import { FloatingLayerDom } from './dom/FloatingLayerDom';
import {
  type CustomGroupHeaderSlotRegistration,
  type CustomTabSlotRegistration,
  GridGroupDom,
} from './dom/GridGroupDom';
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
import { DrawerResizeManager } from './interactions/DrawerResizeManager';
import { FloatingWindowManager } from './interactions/FloatingWindowManager';
import { SashResizeManager } from './interactions/SashResizeManager';
import { ShortcutManager } from './interactions/ShortcutManager';

/**
 * Optional adapter bridge used by host UI frameworks (such as the React Portal Adapter) to observe engine sync passes and render custom slots/icons.
 *
 * @ko React 등 호스트 UI 프레임워크 어댑터가 엔진 동기화 패스를 관찰하고 커스텀 슬롯 및 아이콘 포털을 연결하기 위해 사용하는 브릿지 인터페이스입니다.
 */
export interface RedDokiaAdapterBridge {
  hasRenderTab?: () => boolean;
  hasRenderGroupHeaderActions?: () => boolean;
  hasRenderTopBarRight?: () => boolean;
  hasRenderStatusBarRight?: () => boolean;
  hasRenderEmptyCenter?: () => boolean;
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
  /** @internal */
  public readonly store: RedDokiaStore;
  public readonly controller: RedDokiaController;
  public readonly rootElement: HTMLDivElement;
  public readonly mainAreaElement: HTMLDivElement;
  public readonly gridElement: HTMLElement;
  /** @internal */
  public readonly parkingFrameElement: HTMLDivElement;

  private hostContainer: HTMLElement;
  private bridge?: RedDokiaAdapterBridge;

  private sashManager: SashResizeManager;
  private drawerResizeManager: DrawerResizeManager;
  private floatingManager: FloatingWindowManager;
  private dragManager: DockDragManager;
  private shortcutManager: ShortcutManager;

  private topBarDom: TopBarDom;
  private leftEdgeBarDom: EdgeBarDom;
  private rightEdgeBarDom: EdgeBarDom;
  private gridGroupDom: GridGroupDom;
  private floatingLayerDom: FloatingLayerDom;
  private sashLayerDom: SashLayerDom;
  private dockOverlaysDom: DockOverlaysDom;
  private contextMenuDom: TabContextMenuDom;
  private commandPaletteDom: CommandPaletteDom;
  private statusBarDom: StatusBarDom;
  private popoutWindowDom: PopoutWindowDom;

  private viewHostElements: Map<string, HTMLDivElement> = new Map();
  private viewRenderContexts: Map<string, RedDokiaViewRenderProps> = new Map();
  private mountedVanillaViews: Map<string, MountedVanillaViewEntry> = new Map();
  private prevViewSizes: Map<string, string> = new Map();

  private resizeObserver: ResizeObserver | null = null;
  private unsubscribeStore: () => void;
  private destroyed = false;

  constructor(container: HTMLElement, options: RedDokiaOptions);
  /** @internal */
  constructor(
    container: HTMLElement,
    options: RedDokiaOptions,
    bridge?: RedDokiaAdapterBridge
  );
  constructor(
    container: HTMLElement,
    options: RedDokiaOptions,
    bridge?: RedDokiaAdapterBridge
  ) {
    ensureRedDokiaStyles(container?.ownerDocument);
    this.hostContainer = container;
    this.bridge = bridge;
    this.store = new RedDokiaStore(options);
    this.controller = this.store.controller;
    Object.assign(this, this.controller);

    // Build root DOM skeleton
    this.rootElement = document.createElement('div');
    this.rootElement.className = `reddokia-root${
      options.className ? ` ${options.className}` : ''
    }`;
    this.rootElement.style.width = '100%';
    this.rootElement.style.height = '100%';
    this.rootElement.style.flex = '1 1 0%';
    this.rootElement.style.minWidth = '0';
    this.rootElement.style.minHeight = '0';
    this.rootElement.style.display = 'flex';
    this.rootElement.style.flexDirection = 'column';
    this.rootElement.style.position = 'relative';
    this.rootElement.style.overflow = 'hidden';
    this.rootElement.addEventListener('pointerdown', () => {
      let changed = false;
      if (this.store.contextMenu) {
        this.store.contextMenu = null;
        changed = true;
      }
      if (this.store.activeTopMenu) {
        this.store.activeTopMenu = null;
        changed = true;
      }
      this.gridGroupDom.closeOverflowDropdown();
      if (changed) {
        this.store.notify();
      }
    });

    this.mainAreaElement = document.createElement('div');
    this.mainAreaElement.className = 'rd-main-area';
    this.mainAreaElement.style.flex = '1 1 0%';
    this.mainAreaElement.style.minWidth = '0';
    this.mainAreaElement.style.minHeight = '0';
    this.mainAreaElement.style.display = 'flex';
    this.mainAreaElement.style.position = 'relative';
    this.mainAreaElement.style.overflow = 'hidden';

    this.gridElement = document.createElement('main');
    this.gridElement.className = 'rd-grid-container';
    this.gridElement.style.flex = '1 1 0%';
    this.gridElement.style.minWidth = '0';
    this.gridElement.style.minHeight = '0';
    this.gridElement.style.position = 'relative';
    this.gridElement.style.overflow = 'hidden';
    this.gridElement.setAttribute('aria-label', 'Workspace docking grid');

    this.parkingFrameElement = document.createElement('div');
    this.parkingFrameElement.setAttribute('aria-hidden', 'true');
    this.parkingFrameElement.style.display = 'none';

    this.mainAreaElement.appendChild(this.gridElement);
    this.rootElement.appendChild(this.mainAreaElement);
    this.rootElement.appendChild(this.parkingFrameElement);
    this.hostContainer.appendChild(this.rootElement);

    // Initialize interaction managers
    this.sashManager = new SashResizeManager(
      this.store,
      () => this.gridElement
    );
    this.drawerResizeManager = new DrawerResizeManager(this.store);
    this.floatingManager = new FloatingWindowManager(this.store);
    this.dragManager = new DockDragManager(
      this.store,
      () => this.rootElement,
      () => this.gridElement,
      () => {
        if (!this.destroyed) {
          const geom = this.store.solveGeometry();
          this.dockOverlaysDom.sync(geom, this.dragManager.dragSession);
        }
      }
    );

    const getOrCreateHost = (viewId: string) =>
      this.getOrCreateViewHostElement(viewId);

    // Initialize DOM controllers
    this.topBarDom = new TopBarDom(
      this.store,
      this.rootElement,
      bridge?.customIconBridge
    );
    this.leftEdgeBarDom = new EdgeBarDom(
      'left',
      this.store,
      this.mainAreaElement,
      bridge?.customIconBridge,
      this.dragManager
    );
    this.rightEdgeBarDom = new EdgeBarDom(
      'right',
      this.store,
      this.mainAreaElement,
      bridge?.customIconBridge,
      this.dragManager
    );
    this.gridGroupDom = new GridGroupDom(
      this.store,
      this.gridElement,
      this.dragManager,
      this.drawerResizeManager,
      getOrCreateHost,
      bridge?.customIconBridge
    );
    this.floatingLayerDom = new FloatingLayerDom(
      this.store,
      this.gridElement,
      this.floatingManager,
      this.dragManager,
      getOrCreateHost,
      bridge?.customIconBridge
    );
    this.sashLayerDom = new SashLayerDom(
      this.store,
      this.gridElement,
      this.sashManager
    );
    this.dockOverlaysDom = new DockOverlaysDom(
      this.store,
      this.rootElement,
      this.gridElement
    );
    this.contextMenuDom = new TabContextMenuDom(
      this.store,
      this.rootElement,
      bridge?.customIconBridge
    );
    this.commandPaletteDom = new CommandPaletteDom(
      this.store,
      this.rootElement,
      () => {
        const geom = this.store.solveGeometry();
        this.sashManager.startKeyboardResizeActiveSash(geom);
      },
      bridge?.customIconBridge
    );
    this.statusBarDom = new StatusBarDom(
      this.store,
      this.rootElement,
      bridge?.customIconBridge,
      this.dragManager
    );
    this.popoutWindowDom = new PopoutWindowDom(
      this.store,
      getOrCreateHost,
      this.parkingFrameElement
    );

    this.store.setOpenCommandPaletteHook(() => {
      this.commandPaletteDom.focusInput();
    });

    this.shortcutManager = new ShortcutManager(
      this.store,
      () => this.rootElement,
      () => this.commandPaletteDom.focusInput()
    );

    // Sync TopBar, Left & Right EdgeBars, and StatusBar BEFORE measuring gridElement
    // so that gridElement.getBoundingClientRect() measures the exact remaining flex stage!
    const initTheme = this.store.getActiveTheme();
    applyThemeCssVars(
      this.rootElement,
      initTheme,
      this.store.options.style as Record<string, unknown> | undefined
    );
    this.topBarDom.sync(
      Boolean(this.bridge?.hasRenderTopBarRight?.()),
      () => this.commandPaletteDom.focusInput()
    );
    this.leftEdgeBarDom.sync(this.gridElement);
    this.rightEdgeBarDom.sync(null);
    this.statusBarDom.sync(Boolean(this.bridge?.hasRenderStatusBarRight?.()));

    // Measure initial grid size & observe resizes
    this.setupResizeObserver();

    // Subscribe to store updates
    this.unsubscribeStore = this.store.subscribe(() => {
      this.syncAll();
    });

    // Initial full render pass
    this.syncAll();

    // Notify onReady
    this.store.options.onReady?.(this.controller);

    // Emit dev diagnostic warning if host container rendered with 0px height in browser layout
    if (typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(() => {
        if (this.destroyed) return;
        const hostRect = this.hostContainer.getBoundingClientRect();
        this.checkContainerHeightWarning(hostRect.width, hostRect.height);
      });
    }
  }

  /**
   * Logs a developer warning when the host container has a non-zero width but `0px` height.
   *
   * @ko 호스트 컨테이너에 너비는 있으나 높이가 `0px`일 때 해결 방법을 안내하는 개발자 경고를 출력합니다.
   */
  public checkContainerHeightWarning(width: number, height: number): boolean {
    return checkZeroHeightContainerWarning(width, height);
  }

  private setupResizeObserver(): void {
    const rect = this.gridElement.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      this.store.setContainerSize(
        Math.round(rect.width),
        Math.round(rect.height)
      );
    }

    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver((entries) => {
        for (let i = 0; i < entries.length; i++) {
          const cr = entries[i].contentRect;
          if (cr.width > 0 && cr.height > 0) {
            this.store.setContainerSize(
              Math.round(cr.width),
              Math.round(cr.height)
            );
          }
        }
      });
      this.resizeObserver.observe(this.gridElement);
    }
  }

  private getOrCreateViewHostElement(viewId: string): HTMLDivElement {
    let hostEl = this.viewHostElements.get(viewId);
    if (!hostEl) {
      hostEl = document.createElement('div');
      hostEl.id = `rd-tabpanel-${viewId}`;
      hostEl.setAttribute('role', 'tabpanel');
      hostEl.setAttribute('data-view-host', viewId);
      hostEl.className = 'rd-view-host-portal';
      hostEl.style.width = '100%';
      hostEl.style.height = '100%';
      hostEl.style.flex = '1 1 0%';
      hostEl.style.minWidth = '0';
      hostEl.style.minHeight = '0';
      hostEl.style.position = 'relative';
      hostEl.style.overflow = 'hidden';
      this.parkingFrameElement.appendChild(hostEl);
      this.viewHostElements.set(viewId, hostEl);
    }
    return hostEl;
  }

  public getViewHostElement(viewId: string): HTMLElement | null {
    return this.viewHostElements.get(viewId) ?? null;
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
    for (const viewId of this.store.everMountedViewIds) {
      const hostEl = this.viewHostElements.get(viewId);
      const renderProps = this.viewRenderContexts.get(viewId);
      if (hostEl && renderProps) {
        out.push({ viewId, hostEl, renderProps });
      }
    }
    return out;
  }

  /** @internal */
  public getCustomTabSlots(): Map<string, CustomTabSlotRegistration> {
    if (this.floatingLayerDom.customTabSlots.size === 0) {
      return this.gridGroupDom.customTabSlots;
    }
    const merged = new Map<string, CustomTabSlotRegistration>(
      this.gridGroupDom.customTabSlots
    );
    for (const [k, v] of this.floatingLayerDom.customTabSlots.entries()) {
      merged.set(k, v);
    }
    return merged;
  }

  /** @internal */
  public getCustomHeaderSlots(): Map<
    string,
    CustomGroupHeaderSlotRegistration
  > {
    return this.gridGroupDom.customHeaderSlots;
  }

  /** @internal */
  public getCustomEmptyCenterSlots(): Map<string, HTMLElement> {
    return this.gridGroupDom.customEmptyCenterSlots;
  }

  /** @internal */
  public getCustomTopBarRightElement(): HTMLElement | null {
    return this.topBarDom.getCustomRightSlotElement();
  }

  /** @internal */
  public getCustomStatusBarRightElement(): HTMLElement | null {
    return this.statusBarDom.getCustomRightSlotElement();
  }

  public setOptions(nextOptions: Partial<RedDokiaOptions>): void {
    if (this.destroyed) return;
    if (nextOptions.className !== undefined) {
      this.rootElement.className = `reddokia-root${
        nextOptions.className ? ` ${nextOptions.className}` : ''
      }`;
    }
    this.store.updateOptions(nextOptions);
  }

  private syncAll(): void {
    if (this.destroyed) return;

    const theme = this.store.getActiveTheme();
    applyThemeCssVars(
      this.rootElement,
      theme,
      this.store.options.style as Record<string, unknown> | undefined
    );

    // 1. Sync TopBar
    this.topBarDom.sync(
      Boolean(this.bridge?.hasRenderTopBarRight?.()),
      () => this.commandPaletteDom.focusInput()
    );

    // 2. Sync Left & Right EdgeBars around gridElement before solving geometry
    this.leftEdgeBarDom.sync(this.gridElement);
    this.rightEdgeBarDom.sync(null);
    this.statusBarDom.sync(Boolean(this.bridge?.hasRenderStatusBarRight?.()));

    const gridW = this.gridElement.clientWidth;
    const gridH = this.gridElement.clientHeight;
    if (
      gridW > 0 &&
      gridH > 0 &&
      (this.store.containerSize.width !== gridW ||
        this.store.containerSize.height !== gridH)
    ) {
      this.store.containerSize = { width: gridW, height: gridH };
    }

    const geometry = this.store.solveGeometry();

    // Ensure every ever-mounted view has a persistent hostEl
    for (const vid of this.store.everMountedViewIds) {
      this.getOrCreateViewHostElement(vid);
    }

    // Evict and clean up any dynamically created views that were closed and removed from everMountedViewIds
    for (const [vid, hostEl] of Array.from(this.viewHostElements.entries())) {
      if (!this.store.everMountedViewIds.has(vid)) {
        const mountedEntry = this.mountedVanillaViews.get(vid);
        if (mountedEntry) {
          try {
            mountedEntry.cleanup?.();
          } catch {
            // Ignore cleanup errors
          }
          this.mountedVanillaViews.delete(vid);
        }
        hostEl.remove();
        this.viewHostElements.delete(vid);
        this.viewRenderContexts.delete(vid);
        this.prevViewSizes.delete(vid);
      }
    }

    const hasCustomRenderTab = Boolean(this.bridge?.hasRenderTab?.());

    // 3. Sync Docked & Drawer Groups (moves active docked/drawer view hostEls into their group bodies)
    this.gridGroupDom.sync(geometry, {
      hasCustomRenderTab,
      hasCustomRenderGroupHeaderActions: Boolean(
        this.bridge?.hasRenderGroupHeaderActions?.()
      ),
      hasCustomRenderEmptyCenter: Boolean(
        this.bridge?.hasRenderEmptyCenter?.()
      ),
    });

    // 4. Sync Floating Windows (moves active floating view hostEls into floating bodies)
    this.floatingLayerDom.sync({ hasCustomRenderTab });

    // 5. Sync Pop-out Windows (moves active pop-out view hostEls into pop-out bodies)
    this.popoutWindowDom.sync();

    // 6. Park any inactive or hidden view hostEls in parkingFrameElement without unmounting
    const activePlacedIds = new Set<string>();
    for (const gRect of Object.values(geometry.groupRects)) {
      if (!gRect.collapsed && gRect.node.activeViewId) {
        activePlacedIds.add(gRect.node.activeViewId);
      }
    }
    for (const fg of this.store.layoutState.floatingGroups || []) {
      if (!fg.collapsed) {
        const activeVid = fg.activeViewId || fg.views[0];
        if (activeVid) activePlacedIds.add(activeVid);
      }
    }
    for (const pw of this.store.popoutWindows) {
      const list = pw.views && pw.views.length > 0 ? pw.views : [pw.viewId];
      const activeVid = list.includes(pw.viewId) ? pw.viewId : list[0];
      if (activeVid) activePlacedIds.add(activeVid);
    }

    const viewsMap = this.store.getViewsMap();
    for (const vid of this.store.everMountedViewIds) {
      const hostEl = this.getOrCreateViewHostElement(vid);
      if (!activePlacedIds.has(vid)) {
        hostEl.style.display = 'none';
        safeMoveElement(this.parkingFrameElement, hostEl);
      }

      const vRect = geometry.viewRects[vid];
      const popWin = this.store.popoutWindows.find((p) => {
        const list = p.views && p.views.length > 0 ? p.views : [p.viewId];
        return list.includes(vid);
      });
      const spec = viewsMap.get(vid);

      const isVisible = Boolean(
        (popWin && popWin.viewId === vid) || vRect?.visible
      );
      const renderProps: RedDokiaViewRenderProps = {
        viewId: vid,
        viewSpec: spec,
        params: (spec?.params || {}) as Record<string, any>,
        groupId: popWin ? 'popout' : vRect?.groupId || null,
        isActive: isVisible,
        visible: isVisible,
        width: popWin ? popWin.width : vRect?.width || 0,
        height: popWin ? popWin.height : vRect?.height || 0,
        layoutState: this.store.layoutState,
        geometry,
        controller: this.controller,
      };
      this.viewRenderContexts.set(vid, renderProps);

      // If view provides a `component(container, ctx)` callback or adapter dynamic mounter, invoke/update it
      const mountHandler: RedDokiaViewMountHandler | undefined =
        spec?.component && this.bridge?.mountDynamicComponent
          ? (container, ctx) =>
              this.bridge!.mountDynamicComponent!(spec.component, container, ctx)
          : !this.bridge && typeof spec?.component === 'function'
            ? (spec.component as RedDokiaViewMountHandler)
            : undefined;
      if (mountHandler) {
        let mountedEntry = this.mountedVanillaViews.get(vid);
        if (!mountedEntry) {
          const result = mountHandler(hostEl, renderProps);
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
          this.mountedVanillaViews.set(vid, mountedEntry);
        } else if (mountedEntry.update) {
          mountedEntry.update(renderProps);
        }
      }
    }

    // 7. Sync Sashes, Overlays, Context Menu, Command Palette, StatusBar
    this.sashLayerDom.sync(geometry);
    this.dockOverlaysDom.sync(geometry, this.dragManager.dragSession);
    this.contextMenuDom.sync();
    this.commandPaletteDom.sync();
    this.statusBarDom.sync(Boolean(this.bridge?.hasRenderStatusBarRight?.()));

    // 8. Emit onViewResize for visible views whose solved dimensions changed
    const onResizeCb = this.store.options.onViewResize;
    if (onResizeCb) {
      for (const [vid, vRect] of Object.entries(geometry.viewRects)) {
        if (!vRect.visible) continue;
        const key = `${vRect.groupId}:${vRect.width}x${vRect.height}`;
        if (this.prevViewSizes.get(vid) !== key) {
          this.prevViewSizes.set(vid, key);
          onResizeCb({
            viewId: vid,
            groupId: vRect.groupId,
            top: vRect.top,
            left: vRect.left,
            width: vRect.width,
            height: vRect.height,
          });
        }
      }
    }

    // 9. Notify host framework adapter (e.g. React Portal Adapter)
    this.bridge?.onSync?.();
  }

  public destroy(): void {
    if (this.destroyed) return;
    this.destroyed = true;

    this.unsubscribeStore();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;

    for (const entry of this.mountedVanillaViews.values()) {
      entry.cleanup?.();
    }
    this.mountedVanillaViews.clear();

    this.shortcutManager.destroy();
    this.dragManager.destroy();
    this.floatingManager.destroy();
    this.drawerResizeManager.destroy();
    this.sashManager.destroy();

    this.popoutWindowDom.destroy();
    this.commandPaletteDom.destroy();
    this.contextMenuDom.destroy();
    this.dockOverlaysDom.destroy();
    this.sashLayerDom.destroy();
    this.floatingLayerDom.destroy();
    this.gridGroupDom.destroy();
    this.leftEdgeBarDom.destroy();
    this.rightEdgeBarDom.destroy();
    this.topBarDom.destroy();
    this.statusBarDom.destroy();

    this.store.destroy();
    this.rootElement.remove();
    this.viewHostElements.clear();
    this.viewRenderContexts.clear();
  }
}

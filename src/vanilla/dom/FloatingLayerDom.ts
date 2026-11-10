import { createSvgIconElement } from '../../core/icons/svgRegistry';
import type {
  FloatingResizeDirection,
  RedDokiaFloatingGroup,
} from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { DockDragManager } from '../interactions/DockDragManager';
import type { FloatingWindowManager } from '../interactions/FloatingWindowManager';
import {
  type CustomIconBridge,
  renderIconIntoDom,
  safeMoveElement,
} from './domUtils';

const RESIZE_DIRECTIONS: FloatingResizeDirection[] = [
  'n',
  's',
  'e',
  'w',
  'nw',
  'ne',
  'sw',
  'se',
];

interface FloatingDomEntry {
  winId: string;
  winEl: HTMLDivElement;
  headerEl: HTMLDivElement;
  tabListEl: HTMLDivElement;
  actionsEl: HTMLDivElement;
  bodyEl: HTMLDivElement;
  resizeHandles: Map<FloatingResizeDirection, HTMLDivElement>;
}

/**
 * Vanilla DOM renderer for Zero-Unmount Floating Windows (`.rd-floating-window`).
 *
 * @ko 그리드 상단에 떠 있는 Zero-Unmount 플로팅 창(`.rd-floating-window`)을 키 기반 DOM 캐싱으로 렌더링하는 컨트롤러입니다.
 */
export class FloatingLayerDom {
  private store: RedDokiaStore;
  private gridEl: HTMLElement;
  private floatingManager: FloatingWindowManager;
  private dragManager: DockDragManager;
  private getOrCreateViewHost: (viewId: string) => HTMLElement;
  private customIconBridge?: CustomIconBridge;

  private windowEntries: Map<string, FloatingDomEntry> = new Map();
  private iconCleanups: Array<() => void> = [];

  constructor(
    store: RedDokiaStore,
    gridEl: HTMLElement,
    floatingManager: FloatingWindowManager,
    dragManager: DockDragManager,
    getOrCreateViewHost: (viewId: string) => HTMLElement,
    customIconBridge?: CustomIconBridge
  ) {
    this.store = store;
    this.gridEl = gridEl;
    this.floatingManager = floatingManager;
    this.dragManager = dragManager;
    this.getOrCreateViewHost = getOrCreateViewHost;
    this.customIconBridge = customIconBridge;
  }

  public sync(): void {
    this.clearIconCleanups();
    const floatingGroups = this.store.layoutState.floatingGroups || [];
    const activeIds = new Set<string>();

    for (let i = 0; i < floatingGroups.length; i++) {
      const win = floatingGroups[i];
      activeIds.add(win.id);
      this.syncSingleWindow(win);
    }

    for (const [id, entry] of this.windowEntries.entries()) {
      if (!activeIds.has(id)) {
        entry.winEl.remove();
        this.windowEntries.delete(id);
      }
    }
  }

  private syncSingleWindow(win: RedDokiaFloatingGroup): void {
    let entry = this.windowEntries.get(win.id);
    if (!entry) {
      const winEl = document.createElement('div');
      winEl.setAttribute('data-floating-id', win.id);
      winEl.setAttribute('role', 'dialog');
      const winId = win.id;
      winEl.addEventListener('pointerdown', () => {
        this.floatingManager.bringFloatingWindowToFront(winId);
      });

      const headerEl = document.createElement('div');
      headerEl.className = 'rd-floating-header';

      const tabListEl = document.createElement('div');
      tabListEl.className = 'rd-tab-list';
      tabListEl.setAttribute('role', 'tablist');
      tabListEl.style.flex = '1';
      headerEl.appendChild(tabListEl);

      const actionsEl = document.createElement('div');
      actionsEl.className = 'rd-group-actions';
      headerEl.appendChild(actionsEl);

      const bodyEl = document.createElement('div');
      bodyEl.className = 'rd-floating-body';

      winEl.appendChild(headerEl);
      winEl.appendChild(bodyEl);

      const resizeHandles = new Map<FloatingResizeDirection, HTMLDivElement>();
      for (let i = 0; i < RESIZE_DIRECTIONS.length; i++) {
        const dir = RESIZE_DIRECTIONS[i];
        const hEl = document.createElement('div');
        hEl.className = `rd-floating-resize-handle ${dir}`;
        hEl.addEventListener('pointerdown', (e) => {
          const curWin = (
            this.store.layoutState.floatingGroups || []
          ).find((fg) => fg.id === winId);
          if (curWin) {
            this.floatingManager.handleFloatingResizePointerDown(
              e,
              curWin,
              dir
            );
          }
        });
        resizeHandles.set(dir, hEl);
        winEl.appendChild(hEl);
      }

      this.gridEl.appendChild(winEl);
      entry = {
        winId,
        winEl,
        headerEl,
        tabListEl,
        actionsEl,
        bodyEl,
        resizeHandles,
      };
      this.windowEntries.set(win.id, entry);
    }

    const localeStrings = this.store.getLocaleStrings();
    const viewsMap = this.store.getViewsMap();
    const activeVid = win.activeViewId || win.views[0] || '';
    const activeSpec = viewsMap.get(activeVid);
    const isFocused = this.store.layoutState.activeGroupId === win.id;

    entry.winEl.setAttribute(
      'aria-label',
      activeSpec?.title || `Floating panel ${win.id}`
    );
    entry.winEl.className = [
      'rd-floating-window',
      isFocused ? 'focused' : '',
      win.collapsed ? 'collapsed' : '',
      win.maximized ? 'maximized' : '',
    ]
      .filter(Boolean)
      .join(' ');
    entry.winEl.style.left = `${win.left}px`;
    entry.winEl.style.top = `${win.top}px`;
    entry.winEl.style.width = `${win.width}px`;
    entry.winEl.style.height = win.collapsed ? '32px' : `${win.height}px`;
    entry.winEl.style.zIndex = String(80 + (win.zOrder || 1));

    entry.headerEl.onpointerdown = (e) => {
      this.floatingManager.handleFloatingHeaderPointerDown(e, win);
    };
    entry.headerEl.ondblclick = () => {
      this.store.controller.toggleFloatingMaximize(win.id);
    };

    const existingGrip = entry.headerEl.querySelector('.rd-floating-grip-svg');
    if (!existingGrip) {
      const gripSvg = createSvgIconElement(
        'GripVertical',
        'rd-floating-grip-svg'
      );
      if (gripSvg) {
        entry.headerEl.insertBefore(gripSvg, entry.tabListEl);
      }
    }

    entry.tabListEl.innerHTML = '';
    for (let idx = 0; idx < win.views.length; idx++) {
      const vid = win.views[idx];
      const spec = viewsMap.get(vid);
      if (!spec) continue;
      const isTabActive = activeVid === vid;
      const isClosable = spec.closable !== false && !spec.pinned;

      const tabDiv = document.createElement('div');
      tabDiv.setAttribute('role', 'tab');
      tabDiv.setAttribute('aria-selected', String(isTabActive));
      tabDiv.tabIndex = isTabActive ? 0 : -1;
      tabDiv.className = `rd-tab${isTabActive ? ' active' : ''}`;
      tabDiv.title = spec.title;

      const activateFloatingTab = () => {
        this.store.setLayoutState(
          (prev) => ({
            ...prev,
            activeGroupId: win.id,
            floatingGroups: (prev.floatingGroups || []).map((fg) =>
              fg.id === win.id ? { ...fg, activeViewId: vid } : fg
            ),
          }),
          { recordHistory: false }
        );
      };

      const closeFloatingTab = () => {
        this.store.requestCloseView(vid, win.id);
      };

      tabDiv.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
        activateFloatingTab();
        this.dragManager.startDockDragSession(e, 'tab', vid, win.id);
      });

      tabDiv.addEventListener('auxclick', (e) => {
        if (e.button === 1 && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        }
      });

      tabDiv.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        e.stopPropagation();
        this.store.contextMenu = {
          x: e.clientX,
          y: e.clientY,
          viewId: vid,
          groupId: win.id,
        };
        this.store.notify();
      });

      tabDiv.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          e.stopPropagation();
          const step = e.key === 'ArrowRight' ? 1 : -1;
          const nextIdx = (idx + step + win.views.length) % win.views.length;
          const nextVid = win.views[nextIdx];
          this.store.setLayoutState(
            (prev) => ({
              ...prev,
              activeGroupId: win.id,
              floatingGroups: (prev.floatingGroups || []).map((fg) =>
                fg.id === win.id ? { ...fg, activeViewId: nextVid } : fg
              ),
            }),
            { recordHistory: false }
          );
        } else if (e.key === 'Delete' && isClosable) {
          e.preventDefault();
          e.stopPropagation();
          closeFloatingTab();
        }
      });

      const iconCleanup = renderIconIntoDom(
        tabDiv,
        spec.icon,
        'rd-tab-svg-icon',
        this.customIconBridge
      );
      if (iconCleanup) this.iconCleanups.push(iconCleanup);

      const titleSpan = document.createElement('span');
      titleSpan.className = 'rd-tab-title';
      titleSpan.textContent = spec.title;
      tabDiv.appendChild(titleSpan);

      if (spec.dirty) {
        const dot = document.createElement('span');
        dot.className = 'rd-tab-dirty-dot';
        tabDiv.appendChild(dot);
      }

      if (isClosable) {
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'rd-tab-close';
        closeBtn.title = localeStrings.closeTabTooltip;
        const xSvg = createSvgIconElement('X', 'rd-tab-close-svg');
        if (xSvg) closeBtn.appendChild(xSvg);
        closeBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          closeFloatingTab();
        });
        tabDiv.appendChild(closeBtn);
      }

      entry.tabListEl.appendChild(tabDiv);
    }

    // Header actions
    entry.actionsEl.innerHTML = '';

    // Pop-out button
    const popBtn = this.createActionBtn(
      'ExternalLink',
      win.views.length > 1
        ? localeStrings.popoutGroupWindow || 'Pop-out Group'
        : localeStrings.popoutWindow,
      localeStrings.popoutButton,
      () => {
        if (win.views.length > 1) {
          this.store.popoutGroup(win.id);
        } else if (activeVid) {
          this.store.popoutView(activeVid);
        }
      }
    );
    entry.actionsEl.appendChild(popBtn);

    // Re-dock button
    const dockBtn = this.createActionBtn(
      'Layout',
      win.views.length > 1
        ? localeStrings.redockGroupToGrid || 'Re-dock Group'
        : localeStrings.redockToGrid,
      localeStrings.dockButton,
      () => {
        if (win.views.length > 1) {
          this.store.redockFloatingGroup(win.id);
        } else if (activeVid) {
          this.store.redockFloatingView(activeVid);
        }
      }
    );
    entry.actionsEl.appendChild(dockBtn);

    // Collapse / Roll-up
    entry.actionsEl.appendChild(
      this.createActionBtn(
        win.collapsed ? 'ChevronDown' : 'ChevronUp',
        win.collapsed
          ? localeStrings.expandFloatingTooltip
          : localeStrings.rollupFloatingTooltip,
        undefined,
        () => this.store.controller.toggleFloatingMinimize(win.id)
      )
    );

    // Maximize / Restore
    entry.actionsEl.appendChild(
      this.createActionBtn(
        win.maximized ? 'Minimize2' : 'Maximize2',
        win.maximized
          ? localeStrings.restoreFloatingTooltip
          : localeStrings.maximizeFloatingTooltip,
        undefined,
        () => this.store.controller.toggleFloatingMaximize(win.id)
      )
    );

    // Body content + resize handles
    entry.bodyEl.style.display = win.collapsed ? 'none' : 'block';
    for (const hEl of entry.resizeHandles.values()) {
      hEl.style.display = win.collapsed ? 'none' : '';
      hEl.title =
        localeStrings.floatingResizeTooltip || '드래그하여 플로팅 창 크기 조절';
    }

    if (!win.collapsed && activeVid) {
      const hostEl = this.getOrCreateViewHost(activeVid);
      hostEl.style.display = 'block';
      safeMoveElement(entry.bodyEl, hostEl);
    }
  }

  private createActionBtn(
    iconName: string,
    title: string,
    textLabel: string | undefined,
    onClick: () => void
  ): HTMLButtonElement {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'rd-group-action-btn';
    btn.title = title;
    const svg = createSvgIconElement(iconName, 'rd-group-action-svg');
    if (svg) btn.appendChild(svg);
    if (textLabel) {
      const span = document.createElement('span');
      span.style.fontSize = '10px';
      span.style.marginLeft = '2px';
      span.textContent = textLabel;
      btn.appendChild(span);
    }
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onClick();
    });
    return btn;
  }

  private clearIconCleanups(): void {
    for (let i = 0; i < this.iconCleanups.length; i++) {
      this.iconCleanups[i]();
    }
    this.iconCleanups.length = 0;
  }

  public destroy(): void {
    this.clearIconCleanups();
    for (const entry of this.windowEntries.values()) {
      entry.winEl.remove();
    }
    this.windowEntries.clear();
  }
}

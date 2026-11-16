import { createSvgIconElement } from '../icons/svgRegistry';
import type { SolvedGeometry } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { ActiveDragSessionState } from '../interactions/DockDragManager';

/**
 * Vanilla DOM renderer for drag-and-dock visual overlays (drop preview, tab insert pin, magnetic snap guides, drag ghost HUD, and status toast).
 *
 * @ko 드래그 앤 도킹 시각 오버레이(드롭 프리뷰, 탭 삽입 핀, 플로팅 자석 스냅 가이드라인, 드래그 고스트 HUD, 토스트 알림)를 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class DockOverlaysDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #gridEl: HTMLElement;

  #snapGuideXEl: HTMLDivElement | null = null;
  #snapGuideYEl: HTMLDivElement | null = null;
  #previewEl: HTMLDivElement | null = null;
  #pinEl: HTMLDivElement | null = null;
  #ghostEl: HTMLDivElement | null = null;
  #toastEl: HTMLDivElement | null = null;

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    gridEl: HTMLElement
  ) {
    this.#store = store;
    this.#rootEl = rootEl;
    this.#gridEl = gridEl;
  }

  public sync(
    _geometry: SolvedGeometry,
    dragSession: ActiveDragSessionState | null
  ): void {
    this.#syncSnapGuides();
    this.#syncDragOverlays(dragSession);
    this.#syncToast();
  }

  #syncSnapGuides(): void {
    const { x, y } = this.#store.floatingSnapGuides;
    if (x !== null) {
      if (!this.#snapGuideXEl) {
        this.#snapGuideXEl = document.createElement('div');
        this.#snapGuideXEl.className = 'rd-snap-guide-v';
        this.#gridEl.appendChild(this.#snapGuideXEl);
      }
      this.#snapGuideXEl.style.left = `${x}px`;
    } else if (this.#snapGuideXEl) {
      this.#snapGuideXEl.remove();
      this.#snapGuideXEl = null;
    }

    if (y !== null) {
      if (!this.#snapGuideYEl) {
        this.#snapGuideYEl = document.createElement('div');
        this.#snapGuideYEl.className = 'rd-snap-guide-h';
        this.#gridEl.appendChild(this.#snapGuideYEl);
      }
      this.#snapGuideYEl.style.top = `${y}px`;
    } else if (this.#snapGuideYEl) {
      this.#snapGuideYEl.remove();
      this.#snapGuideYEl = null;
    }
  }

  #syncDragOverlays(dragSession: ActiveDragSessionState | null): void {
    const hit = dragSession?.hitTarget;

    // 1. Preview box (hidden during tab-bar insertion where pin is shown instead)
    if (
      dragSession &&
      hit &&
      hit.kind !== 'none' &&
      hit.kind !== 'tab-bar'
    ) {
      if (!this.#previewEl) {
        this.#previewEl = document.createElement('div');
        this.#previewEl.className = 'rd-drop-preview';
        this.#gridEl.appendChild(this.#previewEl);
      }
      const { kind, groupId, zone, edgeSlot, previewRect } = hit;
      const { top, left, width, height } = previewRect;
      const { sourceGroupId, mode } = dragSession;
      const isSelfCenterNoOp =
        kind === 'group-zone' &&
        groupId === sourceGroupId &&
        (zone === 'center' || mode === 'group');
      this.#previewEl.style.top = `${top}px`;
      this.#previewEl.style.left = `${left}px`;
      this.#previewEl.style.width = `${width}px`;
      this.#previewEl.style.height = `${height}px`;
      this.#previewEl.style.borderStyle =
        kind === 'tear-off-float' || isSelfCenterNoOp ? 'dashed' : 'solid';
      this.#previewEl.style.borderColor =
        kind === 'root-zone'
          ? 'var(--rd-accent-teal)'
          : 'var(--rd-accent)';
      this.#previewEl.setAttribute(
        'data-preview-mode',
        isSelfCenterNoOp
          ? 'noop'
          : kind === 'tear-off-float'
            ? 'float'
            : kind === 'root-zone'
              ? 'root'
              : 'dock'
      );

      let labelEl = this.#previewEl.querySelector(
        '.rd-drop-preview__label'
      ) as HTMLSpanElement | null;
      if (!labelEl) {
        labelEl = document.createElement('span');
        labelEl.className = 'rd-drop-preview__label';
        this.#previewEl.appendChild(labelEl);
      }
      labelEl.textContent = isSelfCenterNoOp
        ? 'NO-OP (SAME GROUP)'
        : kind === 'edge-slot'
          ? `EDGE : ${edgeSlot?.toUpperCase()}`
          : kind === 'root-zone'
            ? `ROOT SPLIT : ${zone?.toUpperCase()}`
            : kind === 'floating-group'
              ? `FLOAT MERGE : ${groupId}`
              : kind === 'tear-off-float'
                ? 'DETACH FLOATING WINDOW'
                : mode === 'group'
                  ? zone === 'center'
                    ? `SWAP GROUP : ${groupId}`
                    : `GROUP SPLIT : ${zone?.toUpperCase()}`
                  : `${groupId} : ${zone?.toUpperCase()}`;
    } else if (this.#previewEl) {
      this.#previewEl.remove();
      this.#previewEl = null;
    }

    // 2. Tab or EdgeBar insert pin
    if (
      dragSession &&
      (hit?.kind === 'tab-bar' ||
        (dragSession.pinHorizontal && hit?.kind === 'edge-slot')) &&
      dragSession.pinLeft !== undefined &&
      dragSession.pinTop !== undefined
    ) {
      const { pinHorizontal, pinLeft, pinTop, pinSpan } = dragSession;
      const targetParent = pinHorizontal ? this.#rootEl : this.#gridEl;
      if (!this.#pinEl) {
        this.#pinEl = document.createElement('div');
        this.#pinEl.className = 'rd-tab-insert-pin';
        this.#pinEl.style.position = 'absolute';
        this.#pinEl.style.zIndex = '210';
        const capTop = document.createElement('span');
        capTop.className = 'rd-tab-insert-pin__cap rd-tab-insert-pin__cap--top';
        const capBottom = document.createElement('span');
        capBottom.className =
          'rd-tab-insert-pin__cap rd-tab-insert-pin__cap--bottom';
        this.#pinEl.appendChild(capTop);
        this.#pinEl.appendChild(capBottom);
        targetParent.appendChild(this.#pinEl);
      } else if (this.#pinEl.parentElement !== targetParent) {
        targetParent.appendChild(this.#pinEl);
      }
      this.#pinEl.style.left = `${pinLeft}px`;
      this.#pinEl.style.top = `${pinTop}px`;
      if (pinHorizontal) {
        this.#pinEl.style.width = `${pinSpan || 30}px`;
        this.#pinEl.style.height = '2px';
      } else {
        this.#pinEl.style.width = '2px';
        this.#pinEl.style.height = `${hit.previewRect.height || 28}px`;
      }
    } else if (this.#pinEl) {
      this.#pinEl.remove();
      this.#pinEl = null;
    }

    // 3. Drag ghost HUD
    if (dragSession) {
      const { cursorX, cursorY, mode, sourceGroupId, viewId } = dragSession;
      if (!this.#ghostEl) {
        this.#ghostEl = document.createElement('div');
        this.#ghostEl.className = 'rd-drag-ghost';
        this.#rootEl.appendChild(this.#ghostEl);
      }
      this.#ghostEl.style.left = `${cursorX + 14}px`;
      this.#ghostEl.style.top = `${cursorY + 14}px`;
      this.#ghostEl.innerHTML = '';

      const iconSvg = createSvgIconElement(
        mode === 'group' ? 'Layers' : 'AppWindow',
        'rd-drag-ghost-svg'
      );
      if (iconSvg) this.#ghostEl.appendChild(iconSvg);

      const viewsMap = this.#store.getViewsMap();
      const { hudSwapGroups, hudHoldAltTearOff } =
        this.#store.getLocaleStrings();
      const titleSpan = document.createElement('span');
      titleSpan.textContent =
        mode === 'group'
          ? `Group: ${sourceGroupId}`
          : viewsMap.get(viewId)?.title || viewId;
      this.#ghostEl.appendChild(titleSpan);

      if (hit && hit.kind !== 'none') {
        const { kind, edgeSlot, tabInsertIndex, zone, groupId } = hit;
        const badge = document.createElement('span');
        badge.style.color = '#60a5fa';
        badge.style.fontFamily = 'var(--rd-font-mono)';
        badge.style.fontSize = '10.5px';
        badge.textContent =
          kind === 'edge-slot'
            ? `→ Edge [${edgeSlot}${
                tabInsertIndex !== null ? ` #${tabInsertIndex + 1}` : ''
              }]`
            : kind === 'root-zone'
              ? `→ Root Edge [${zone?.toUpperCase()}]`
              : kind === 'floating-group'
                ? `→ Merge Float [${groupId}]`
                : kind === 'tear-off-float'
                  ? '→ Float Window'
                  : mode === 'group'
                    ? zone === 'center' || kind === 'tab-bar'
                      ? `⇄ ${hudSwapGroups || 'Swap Groups'} [${groupId}]`
                      : `→ Move Group [${groupId} : ${zone?.toUpperCase()}]`
                    : kind === 'tab-bar'
                      ? `→ Tab #${(tabInsertIndex ?? 0) + 1}`
                      : `→ ${groupId} [${zone?.toUpperCase()}]`;
        this.#ghostEl.appendChild(badge);
      } else {
        const hint = document.createElement('span');
        hint.style.color = 'var(--rd-text-muted)';
        hint.style.fontSize = '10px';
        hint.textContent =
          mode === 'edge-item'
            ? 'Drop on Left / Right EdgeBar'
            : hudHoldAltTearOff || '(Hold Alt to Float)';
        this.#ghostEl.appendChild(hint);
      }
    } else if (this.#ghostEl) {
      this.#ghostEl.remove();
      this.#ghostEl = null;
    }
  }

  #syncToast(): void {
    const msg = this.#store.toastMessage;
    if (!msg) {
      if (this.#toastEl) {
        this.#toastEl.remove();
        this.#toastEl = null;
      }
      return;
    }

    if (!this.#toastEl) {
      this.#toastEl = document.createElement('div');
      this.#toastEl.className = 'rd-toast';
      this.#rootEl.appendChild(this.#toastEl);
    }

    this.#toastEl.innerHTML = '';
    const svg = createSvgIconElement('CheckCircle2', 'rd-toast-svg');
    if (svg) this.#toastEl.appendChild(svg);
    const span = document.createElement('span');
    span.textContent = msg;
    this.#toastEl.appendChild(span);
  }

  public destroy(): void {
    this.#snapGuideXEl?.remove();
    this.#snapGuideYEl?.remove();
    this.#previewEl?.remove();
    this.#pinEl?.remove();
    this.#ghostEl?.remove();
    this.#toastEl?.remove();
  }
}

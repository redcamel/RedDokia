import { createSvgIconElement } from '../icons/svgRegistry';
import type { RedDokiaSolvedGeometry } from '../types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { ActiveDragSessionState } from '../interactions/DockDragManager';

/**
 * Vanilla DOM renderer for drag-and-dock visual overlays (drop preview, tab insert pin, and drag ghost HUD).
 *
 * @ko 드래그 앤 도킹 시각 오버레이(드롭 프리뷰, 탭 삽입 핀, 드래그 고스트 HUD)를 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class DockOverlaysDom {
  #store: RedDokiaStore;
  #rootEl: HTMLElement;
  #gridEl: HTMLElement;

  #previewEl: HTMLDivElement | null = null;
  #pinEl: HTMLDivElement | null = null;
  #ghostEl: HTMLDivElement | null = null;
  #ghostTitleEl: HTMLSpanElement | null = null;
  #lastGhostTitle = '';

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
    geometry: RedDokiaSolvedGeometry,
    dragSession: ActiveDragSessionState | null
  ): void {
    this.#syncDragOverlays(geometry, dragSession);
  }

  #syncDragOverlays(
    geometry: RedDokiaSolvedGeometry,
    dragSession: ActiveDragSessionState | null
  ): void {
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
      const { kind, groupId, zone, previewRect } = hit;
      const { top, left, width, height } = previewRect;
      const { sourceGroupId } = dragSession;
      const targetGroupViewsCount = groupId
        ? geometry.groupRects[groupId]?.node.views.length ?? 0
        : 0;
      const isSelfCenterNoOp =
        kind === 'group-zone' &&
        groupId === sourceGroupId &&
        (zone === 'center' || targetGroupViewsCount <= 1);
      this.#previewEl.style.top = `${top}px`;
      this.#previewEl.style.left = `${left}px`;
      this.#previewEl.style.width = `${width}px`;
      this.#previewEl.style.height = `${height}px`;
      this.#previewEl.style.borderStyle =
        kind === 'tear-off-float' || isSelfCenterNoOp ? 'dashed' : 'solid';
      this.#previewEl.style.borderColor =
        kind === 'root-zone'
          ? 'var(--rd-accent-secondary)'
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

    // 3. Drag ghost HUD (skipped for OS/HTML5 native drags that provide their own browser ghost)
    if (dragSession && !dragSession.hideGhost) {
      const { cursorX, cursorY, viewId } = dragSession;
      if (!this.#ghostEl) {
        this.#ghostEl = document.createElement('div');
        this.#ghostEl.className = 'rd-drag-ghost';
        const iconSvg = createSvgIconElement(
          'AppWindow',
          'rd-drag-ghost-svg'
        );
        if (iconSvg) this.#ghostEl.appendChild(iconSvg);
        this.#ghostTitleEl = document.createElement('span');
        this.#ghostEl.appendChild(this.#ghostTitleEl);
        this.#lastGhostTitle = '';
        this.#rootEl.appendChild(this.#ghostEl);
      }
      this.#ghostEl.style.left = `${cursorX + 14}px`;
      this.#ghostEl.style.top = `${cursorY + 14}px`;

      const title =
        dragSession.ghostTitle ||
        this.#store.getViewsMap().get(viewId)?.title ||
        viewId;
      if (this.#ghostTitleEl && title !== this.#lastGhostTitle) {
        this.#ghostTitleEl.textContent = title;
        this.#lastGhostTitle = title;
      }
    } else if (this.#ghostEl) {
      this.#ghostEl.remove();
      this.#ghostEl = null;
      this.#ghostTitleEl = null;
      this.#lastGhostTitle = '';
    }
  }

  public destroy(): void {
    this.#previewEl?.remove();
    this.#pinEl?.remove();
    this.#ghostEl?.remove();
  }
}

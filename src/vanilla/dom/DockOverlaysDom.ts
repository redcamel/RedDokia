import { createSvgIconElement } from '../../core/icons/svgRegistry';
import type { DockZone, SolvedGeometry } from '../../core/types';
import type { RedDokiaStore } from '../RedDokiaStore';
import type { ActiveDragSessionState } from '../interactions/DockDragManager';

/**
 * Vanilla DOM renderer for drag-and-dock visual overlays (drop preview, 5-zone compass, 4-edge root compass, tab insert pin, magnetic snap guides, drag ghost HUD, and status toast).
 *
 * @ko 드래그 앤 도킹 시각 오버레이(드롭 프리뷰, 5-Zone 컴퍼스, 4방향 루트 외곽 컴퍼스, 탭 삽입 핀, 플로팅 자석 스냅 가이드라인, 드래그 고스트 HUD, 토스트 알림)를 렌더링하는 Vanilla DOM 컨트롤러입니다.
 */
export class DockOverlaysDom {
  private store: RedDokiaStore;
  private rootEl: HTMLElement;
  private gridEl: HTMLElement;

  private snapGuideXEl: HTMLDivElement | null = null;
  private snapGuideYEl: HTMLDivElement | null = null;
  private previewEl: HTMLDivElement | null = null;
  private pinEl: HTMLDivElement | null = null;
  private compassEl: HTMLDivElement | null = null;
  private rootCompassEl: HTMLDivElement | null = null;
  private ghostEl: HTMLDivElement | null = null;
  private toastEl: HTMLDivElement | null = null;

  constructor(
    store: RedDokiaStore,
    rootEl: HTMLElement,
    gridEl: HTMLElement
  ) {
    this.store = store;
    this.rootEl = rootEl;
    this.gridEl = gridEl;
  }

  public sync(
    geometry: SolvedGeometry,
    dragSession: ActiveDragSessionState | null
  ): void {
    this.syncSnapGuides();
    this.syncDragOverlays(geometry, dragSession);
    this.syncToast();
  }

  private syncSnapGuides(): void {
    const { x, y } = this.store.floatingSnapGuides;
    if (x !== null) {
      if (!this.snapGuideXEl) {
        this.snapGuideXEl = document.createElement('div');
        this.snapGuideXEl.className = 'rd-snap-guide-v';
        this.gridEl.appendChild(this.snapGuideXEl);
      }
      this.snapGuideXEl.style.left = `${x}px`;
    } else if (this.snapGuideXEl) {
      this.snapGuideXEl.remove();
      this.snapGuideXEl = null;
    }

    if (y !== null) {
      if (!this.snapGuideYEl) {
        this.snapGuideYEl = document.createElement('div');
        this.snapGuideYEl.className = 'rd-snap-guide-h';
        this.gridEl.appendChild(this.snapGuideYEl);
      }
      this.snapGuideYEl.style.top = `${y}px`;
    } else if (this.snapGuideYEl) {
      this.snapGuideYEl.remove();
      this.snapGuideYEl = null;
    }
  }

  private syncDragOverlays(
    geometry: SolvedGeometry,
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
      if (!this.previewEl) {
        this.previewEl = document.createElement('div');
        this.previewEl.className = 'rd-dock-preview rd-drop-preview';
        this.gridEl.appendChild(this.previewEl);
      }
      const isSelfCenterNoOp =
        hit.kind === 'group-zone' &&
        hit.zone === 'center' &&
        hit.groupId === dragSession.sourceGroupId;
      this.previewEl.style.top = `${hit.previewRect.top}px`;
      this.previewEl.style.left = `${hit.previewRect.left}px`;
      this.previewEl.style.width = `${hit.previewRect.width}px`;
      this.previewEl.style.height = `${hit.previewRect.height}px`;
      this.previewEl.style.borderStyle =
        hit.kind === 'tear-off-float' || isSelfCenterNoOp ? 'dashed' : 'solid';
      this.previewEl.style.borderColor =
        hit.kind === 'root-zone'
          ? 'var(--rd-accent-teal)'
          : 'var(--rd-accent)';
      this.previewEl.setAttribute(
        'data-preview-mode',
        isSelfCenterNoOp
          ? 'noop'
          : hit.kind === 'tear-off-float'
            ? 'float'
            : hit.kind === 'root-zone'
              ? 'root'
              : 'dock'
      );

      let labelEl = this.previewEl.querySelector(
        '.rd-drop-preview__label'
      ) as HTMLSpanElement | null;
      if (!labelEl) {
        labelEl = document.createElement('span');
        labelEl.className = 'rd-drop-preview__label';
        this.previewEl.appendChild(labelEl);
      }
      labelEl.textContent = isSelfCenterNoOp
        ? 'NO-OP (SAME GROUP)'
        : hit.kind === 'edge-slot'
          ? `EDGE : ${hit.edgeSlot?.toUpperCase()}`
          : hit.kind === 'root-zone'
            ? `ROOT SPLIT : ${hit.zone?.toUpperCase()}`
            : hit.kind === 'floating-group'
              ? `FLOAT MERGE : ${hit.groupId}`
              : hit.kind === 'tear-off-float'
                ? 'DETACH FLOATING WINDOW'
                : dragSession.mode === 'group'
                  ? hit.zone === 'center'
                    ? `SWAP GROUP : ${hit.groupId}`
                    : `GROUP SPLIT : ${hit.zone?.toUpperCase()}`
                  : `${hit.groupId} : ${hit.zone?.toUpperCase()}`;
    } else if (this.previewEl) {
      this.previewEl.remove();
      this.previewEl = null;
    }

    // 2. Tab insert pin
    if (
      dragSession &&
      hit?.kind === 'tab-bar' &&
      dragSession.pinLeft !== undefined &&
      dragSession.pinTop !== undefined
    ) {
      if (!this.pinEl) {
        this.pinEl = document.createElement('div');
        this.pinEl.className = 'rd-tab-insert-pin';
        this.pinEl.style.position = 'absolute';
        this.pinEl.style.zIndex = '210';
        const capTop = document.createElement('span');
        capTop.className = 'rd-tab-insert-pin__cap rd-tab-insert-pin__cap--top';
        const capBottom = document.createElement('span');
        capBottom.className =
          'rd-tab-insert-pin__cap rd-tab-insert-pin__cap--bottom';
        this.pinEl.appendChild(capTop);
        this.pinEl.appendChild(capBottom);
        this.gridEl.appendChild(this.pinEl);
      }
      this.pinEl.style.left = `${dragSession.pinLeft}px`;
      this.pinEl.style.top = `${dragSession.pinTop}px`;
      this.pinEl.style.height = `${hit.previewRect.height || 28}px`;
    } else if (this.pinEl) {
      this.pinEl.remove();
      this.pinEl = null;
    }

    // 3. 5-zone compass & 4-edge root compass
    if (dragSession) {
      const hoveredGroupRect =
        hit?.groupId && geometry.groupRects[hit.groupId]
          ? geometry.groupRects[hit.groupId]
          : null;
      const shouldShowCompass =
        hoveredGroupRect &&
        !hoveredGroupRect.collapsed &&
        !hoveredGroupRect.node.locked &&
        hit?.kind !== 'tear-off-float' &&
        !(
          dragSession.mode === 'group' &&
          hit?.groupId === dragSession.sourceGroupId
        );

      if (shouldShowCompass && hoveredGroupRect) {
        if (!this.compassEl) {
          this.compassEl = document.createElement('div');
          this.compassEl.className = 'rd-dock-compass rd-compass';
          this.compassEl.style.position = 'absolute';
          this.compassEl.style.zIndex = '210';
          const buildCompassCell = (
            zone: DockZone,
            barClass: string
          ): HTMLDivElement => {
            const cell = document.createElement('div');
            cell.setAttribute('data-compass-cell', zone);
            cell.setAttribute('data-compass-zone', zone);
            cell.className = `rd-compass-cell rd-compass-cell--${zone} rd-compass-btn ${zone}`;
            const bar = document.createElement('span');
            bar.className = barClass;
            cell.appendChild(bar);
            return cell;
          };
          this.compassEl.appendChild(document.createElement('div'));
          this.compassEl.appendChild(
            buildCompassCell('top', 'rd-compass-cell__bar-h')
          );
          this.compassEl.appendChild(document.createElement('div'));
          this.compassEl.appendChild(
            buildCompassCell('left', 'rd-compass-cell__bar-v')
          );
          this.compassEl.appendChild(
            buildCompassCell('center', 'rd-compass-cell__bar-center')
          );
          this.compassEl.appendChild(
            buildCompassCell('right', 'rd-compass-cell__bar-v')
          );
          this.compassEl.appendChild(document.createElement('div'));
          this.compassEl.appendChild(
            buildCompassCell('bottom', 'rd-compass-cell__bar-h')
          );
          this.compassEl.appendChild(document.createElement('div'));
          this.gridEl.appendChild(this.compassEl);
        }
        const compassSize = 114;
        this.compassEl.style.left = `${Math.round(
          hoveredGroupRect.left + hoveredGroupRect.width / 2 - compassSize / 2
        )}px`;
        this.compassEl.style.top = `${Math.round(
          hoveredGroupRect.top + hoveredGroupRect.height / 2 - compassSize / 2
        )}px`;

        const activeZone =
          hit?.kind === 'group-zone' && hit.zone ? hit.zone : 'none';
        this.compassEl.setAttribute('data-active-zone', activeZone);
        const cells = this.compassEl.querySelectorAll('[data-compass-zone]');
        for (let i = 0; i < cells.length; i++) {
          const c = cells[i] as HTMLElement;
          const z = c.getAttribute('data-compass-zone') as DockZone;
          c.className = `rd-compass-cell rd-compass-cell--${z} rd-compass-btn ${z}${
            activeZone === z ? ' active' : ''
          }`;
        }
      } else if (this.compassEl) {
        this.compassEl.remove();
        this.compassEl = null;
      }

      if (!this.rootCompassEl) {
        this.rootCompassEl = document.createElement('div');
        this.rootCompassEl.className = 'rd-root-compass';
        const rootZones: Array<{
          zone: Exclude<DockZone, 'center'>;
          barClass: string;
        }> = [
          { zone: 'top', barClass: 'rd-root-pill__bar-h' },
          { zone: 'bottom', barClass: 'rd-root-pill__bar-h' },
          { zone: 'left', barClass: 'rd-root-pill__bar-v' },
          { zone: 'right', barClass: 'rd-root-pill__bar-v' },
        ];
        for (let i = 0; i < rootZones.length; i++) {
          const rz = rootZones[i];
          const pill = document.createElement('div');
          pill.setAttribute('data-root-pill', rz.zone);
          pill.setAttribute('data-root-zone', rz.zone);
          pill.className = `rd-root-pill rd-root-pill--${rz.zone} rd-root-compass-btn ${rz.zone}`;
          const bar = document.createElement('span');
          bar.className = rz.barClass;
          pill.appendChild(bar);
          this.rootCompassEl.appendChild(pill);
        }
        this.gridEl.appendChild(this.rootCompassEl);
      }
      const activeRootZone =
        hit?.kind === 'root-zone' && hit.zone ? hit.zone : 'none';
      this.rootCompassEl.setAttribute('data-active-root-zone', activeRootZone);
      const pills = this.rootCompassEl.querySelectorAll('[data-root-zone]');
      for (let i = 0; i < pills.length; i++) {
        const el = pills[i] as HTMLElement;
        const z = el.getAttribute('data-root-zone');
        el.className = `rd-root-pill rd-root-pill--${z} rd-root-compass-btn ${z}${
          activeRootZone === z ? ' active' : ''
        }`;
      }

      // 4. Drag ghost HUD
      if (!this.ghostEl) {
        this.ghostEl = document.createElement('div');
        this.ghostEl.className = 'rd-drag-ghost';
        this.rootEl.appendChild(this.ghostEl);
      }
      this.ghostEl.style.left = `${dragSession.cursorX + 14}px`;
      this.ghostEl.style.top = `${dragSession.cursorY + 14}px`;
      this.ghostEl.innerHTML = '';

      const iconSvg = createSvgIconElement(
        dragSession.mode === 'group' ? 'Layers' : 'AppWindow',
        'rd-drag-ghost-svg'
      );
      if (iconSvg) this.ghostEl.appendChild(iconSvg);

      const viewsMap = this.store.getViewsMap();
      const localeStrings = this.store.getLocaleStrings();
      const titleSpan = document.createElement('span');
      titleSpan.textContent =
        dragSession.mode === 'group'
          ? `Group: ${dragSession.sourceGroupId}`
          : viewsMap.get(dragSession.viewId)?.title || dragSession.viewId;
      this.ghostEl.appendChild(titleSpan);

      if (hit && hit.kind !== 'none') {
        const badge = document.createElement('span');
        badge.style.color = '#60a5fa';
        badge.style.fontFamily = 'var(--rd-font-mono)';
        badge.style.fontSize = '10.5px';
        badge.textContent =
          hit.kind === 'edge-slot'
            ? `→ Edge [${hit.edgeSlot}]`
            : hit.kind === 'root-zone'
              ? `→ Root Edge [${hit.zone?.toUpperCase()}]`
              : hit.kind === 'floating-group'
                ? `→ Merge Float [${hit.groupId}]`
                : hit.kind === 'tear-off-float'
                  ? '→ Float Window'
                  : dragSession.mode === 'group'
                    ? hit.zone === 'center' || hit.kind === 'tab-bar'
                      ? `⇄ ${localeStrings.hudSwapGroups || 'Swap Groups'} [${hit.groupId}]`
                      : `→ Move Group [${hit.groupId} : ${hit.zone?.toUpperCase()}]`
                    : hit.kind === 'tab-bar'
                      ? `→ Tab #${(hit.tabInsertIndex ?? 0) + 1}`
                      : `→ ${hit.groupId} [${hit.zone?.toUpperCase()}]`;
        this.ghostEl.appendChild(badge);
      } else {
        const hint = document.createElement('span');
        hint.style.color = 'var(--rd-text-muted)';
        hint.style.fontSize = '10px';
        hint.textContent =
          localeStrings.hudHoldAltTearOff || '(Hold Alt to Float)';
        this.ghostEl.appendChild(hint);
      }
    } else {
      if (this.compassEl) {
        this.compassEl.remove();
        this.compassEl = null;
      }
      if (this.rootCompassEl) {
        this.rootCompassEl.remove();
        this.rootCompassEl = null;
      }
      if (this.ghostEl) {
        this.ghostEl.remove();
        this.ghostEl = null;
      }
    }
  }

  private syncToast(): void {
    const msg = this.store.toastMessage;
    if (!msg) {
      if (this.toastEl) {
        this.toastEl.remove();
        this.toastEl = null;
      }
      return;
    }

    if (!this.toastEl) {
      this.toastEl = document.createElement('div');
      this.toastEl.className = 'rd-toast';
      this.rootEl.appendChild(this.toastEl);
    }

    this.toastEl.innerHTML = '';
    const svg = createSvgIconElement('CheckCircle2', 'rd-toast-svg');
    if (svg) this.toastEl.appendChild(svg);
    const span = document.createElement('span');
    span.textContent = msg;
    this.toastEl.appendChild(span);
  }

  public destroy(): void {
    this.snapGuideXEl?.remove();
    this.snapGuideYEl?.remove();
    this.previewEl?.remove();
    this.pinEl?.remove();
    this.compassEl?.remove();
    this.rootCompassEl?.remove();
    this.rootCompassEl = null;
    this.ghostEl?.remove();
    this.toastEl?.remove();
  }
}

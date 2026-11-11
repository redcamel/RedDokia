import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Displays real-time viewport bounds (`width`, `height`) and docking host (`viewId`, `groupId`).
 * [KO] 패널의 실시간 뷰포트 크기(`width`, `height`)와 현재 소속된 도킹 그룹(`viewId`, `groupId`)을 표시합니다.
 */
const LiveBoundsPanel: RedDokiaViewMountHandler = (
  container,
  { viewId, groupId, width, height, controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--between">
      <div class="rd-panel-col">
        <div><span class="rd-panel-badge rd-panel-badge--accent">LIVE GEOMETRY</span></div>
        <div class="rd-panel-card">
          <div class="rd-panel-viewport-label">Viewport Bounds</div>
          <div class="rd-panel-hero" data-size>${Math.round(width)} × ${Math.round(height)}px</div>
          <div class="rd-panel-mono-meta rd-panel-mono-meta--offset" data-meta>view: ${viewId} · group: ${groupId ?? 'floating'}</div>
        </div>
      </div>
      <div>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector('[data-size]')!;
  const metaEl = container.querySelector('[data-meta]')!;
  // [EN] Restore layout to `defaultLayout` schema
  // [KO] 레이아웃을 초기 `defaultLayout` 상태로 복원
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });

  return {
    // [EN] Syncs updated geometry and group host without re-mounting the DOM
    // [KO] DOM 재마운트 없이 변경된 크기와 도킹 그룹 정보만 즉시 동기화
    update: ({ viewId: vId, groupId: gId, width: w, height: h }) => {
      sizeEl.textContent = `${Math.round(w)} × ${Math.round(h)}px`;
      metaEl.textContent = `view: ${vId} · group: ${groupId ?? 'floating'}`;
    },
  };
};

export default LiveBoundsPanel;

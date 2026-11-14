import { createRedDokia } from 'reddokia';
import { step05LayoutSchema } from '../../layoutSchema';
import { step05ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the CenterStage protection & custom `renderEmptyCenter` welcome screen demo directly into `container`.
 * [KO] `centerStage: true` 영역 보존 및 `renderEmptyCenter` 커스텀 웰컴 화면 워크스페이스를 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step05ViewsSchema,
  defaultLayout: step05LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
  showEdgeBars: false,
  // [EN] Custom welcome UI rendered when `centerStage` has zero open tabs
  // [KO] `centerStage` 그룹의 모든 탭이 닫혔을 때 렌더링할 커스텀 웰컴 화면
  renderEmptyCenter: (emptyContainer, controller) => {
    emptyContainer.innerHTML = `
      <div style="height: 100%; padding: 24px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; text-align: center; background: var(--rd-editor-bg); color: var(--rd-text-main);">
        <span class="rd-panel-badge rd-panel-badge--teal rd-panel-pill">CENTER STAGE PROTECTED</span>
        <h3 class="rd-panel-title">No Open Documents</h3>
        <p class="rd-panel-body" style="max-width: 420px;">
          Even with zero tabs, <code class="rd-panel-inline-code">centerStage: true</code> preserves the workspace frame.
        </p>
        <div class="rd-panel-row" style="justify-content: center;">
          <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-reopen>Reopen SceneGraph.tsx</button>
          <button type="button" class="rd-panel-btn" data-reset>Reset All</button>
        </div>
      </div>
    `;
    emptyContainer
      .querySelector('[data-reopen]')!
      .addEventListener('click', () => {
        controller.openView('cs-doc-1', 'cs-main-stage');
      });
    emptyContainer
      .querySelector('[data-reset]')!
      .addEventListener('click', () => {
        controller.resetLayout();
      });
  },
});

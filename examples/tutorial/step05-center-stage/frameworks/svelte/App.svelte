<script lang="ts">
  /**
   * [EN] Mounts the CenterStage protection & custom `mountEmptyCenter` welcome screen demo in Svelte 5.
   * [KO] Svelte 5 환경에서 `centerStage: true` 영역 보존 및 커스텀 웰컴 화면을 시연합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step05LayoutSchema } from './layoutSchema';
  import { step05ViewsSchema } from './viewsSchema';
  import '../../../panelStyles.css';

  // [EN] Custom welcome UI mounted when `centerStage` has zero open tabs
  // [KO] `centerStage` 그룹의 모든 탭이 닫혔을 때 마운트할 커스텀 웰컴 화면
  const mountEmptyCenter = (
    container: HTMLElement,
    controller: RedDokiaController
  ) => {
    container.innerHTML = `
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
    container.querySelector('[data-reopen]')!.addEventListener('click', () => {
      controller.openView('cs-doc-1', 'cs-main-stage');
    });
    container.querySelector('[data-reset]')!.addEventListener('click', () => {
      controller.resetLayout();
    });
  };
</script>

<RedDokia
  views={step05ViewsSchema}
  defaultLayout={step05LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
  mountEmptyCenter={mountEmptyCenter}
/>

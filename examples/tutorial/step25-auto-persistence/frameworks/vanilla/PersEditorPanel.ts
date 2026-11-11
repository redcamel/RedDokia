import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the Persistence Guide ('pers-editor').
 * [KO] 자동 영속화 가이드 패널('pers-editor')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PersEditorPanel: RedDokiaViewMountHandler = (
  container,
  { layoutState, controller, groupId }
) => {
  let currentGroupId = groupId;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 25 · Auto Persistence &amp; Schema Version</div>
      <div class="rd-panel-mono-card">
        Active Version: <strong data-ver>${layoutState.version ?? 'default'}</strong> · Group: <strong data-grp>${groupId ?? ''}</strong>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-split>Split Right (Persisted!)</button>
        <button type="button" class="rd-panel-btn" data-float>Float Scratchpad</button>
      </div>
      <div class="rd-panel-body">
        1. Resize or split panels and click <strong>Remount (Simulate Page Reload)</strong> — <code class="rd-panel-inline-code">localStorage</code> restores your exact layout.<br />
        2. Switch <code class="rd-panel-inline-code">storageVersion</code> between <code class="rd-panel-inline-code">v1</code> and <code class="rd-panel-inline-code">v2</code> — mismatched cache versions safely reset to <code class="rd-panel-inline-code">defaultLayout</code>!
      </div>
    </div>
  `;

  const verEl = container.querySelector('[data-ver]')!;
  const grpEl = container.querySelector('[data-grp]')!;

  // [EN] Split current group horizontally
  // [KO] 현재 그룹을 우측으로 수평 분할
  container.querySelector('[data-split]')!.addEventListener('click', () => {
    if (currentGroupId) {
      controller.splitGroup(currentGroupId, 'horizontal');
    }
  });

  // [EN] Float Scratchpad panel
  // [KO] Scratchpad 패널을 플로팅 창으로 분리
  container.querySelector('[data-float]')!.addEventListener('click', () => {
    controller.floatView('pers-notes', { width: 300, height: 200 });
  });

  return {
    update: ({ layoutState: nextState, groupId: nextGroupId }) => {
      currentGroupId = nextGroupId;
      verEl.textContent = nextState.version ?? 'default';
      grpEl.textContent = nextGroupId ?? '';
    },
  };
};

export default PersEditorPanel;

import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM studio panel combining layout Undo/Redo, JSON snapshot export/import, and `resetLayout()`.
 * [KO] 레이아웃 실행 취소, JSON 스냅샷 내보내기/복원, 초기화를 제어하는 순수 DOM 스튜디오 패널입니다.
 */
const PersistenceStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 15 · Persistence &amp; History</div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-undo>← Undo (Alt+Z)</button>
        <button type="button" class="rd-panel-btn" data-redo>Redo (Alt+Shift+Z) →</button>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-export>Export JSON</button>
        <button type="button" class="rd-panel-btn" data-import>Import JSON</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset Layout</button>
      </div>
      <div class="rd-panel-mono-meta" data-status>Auto-saved via storageKey="reddokia-tutorial-step15".</div>
      <textarea
        data-textarea
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style="flex:1;box-sizing:border-box;padding:10px 12px;border-radius:8px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-main);font-family:var(--rd-font-mono);font-size:12px;line-height:1.5;resize:none;outline:none;min-height:120px;"
      ></textarea>
    </div>
  `;

  const undoBtn = container.querySelector<HTMLButtonElement>('[data-undo]')!;
  const redoBtn = container.querySelector<HTMLButtonElement>('[data-redo]')!;
  const exportBtn = container.querySelector<HTMLButtonElement>('[data-export]')!;
  const importBtn = container.querySelector<HTMLButtonElement>('[data-import]')!;
  const resetBtn = container.querySelector<HTMLButtonElement>('[data-reset]')!;
  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;
  const textareaEl = container.querySelector<HTMLTextAreaElement>('[data-textarea]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    undoBtn.disabled = !props.controller.canUndo();
    redoBtn.disabled = !props.controller.canRedo();
  };

  syncDom(initialProps);

  undoBtn.addEventListener('click', () => {
    currentProps.controller.undoLayout();
  });

  redoBtn.addEventListener('click', () => {
    currentProps.controller.redoLayout();
  });

  exportBtn.addEventListener('click', () => {
    const exported = currentProps.controller.exportLayoutJson();
    textareaEl.value = exported;
    statusEl.textContent = `Exported ${exported.length} chars. Move tabs, then click Import!`;
  });

  importBtn.addEventListener('click', () => {
    const raw = textareaEl.value.trim();
    if (!raw) {
      statusEl.textContent = 'Click "Export JSON" first to capture a snapshot.';
      return;
    }
    const ok = currentProps.controller.importLayoutJson(raw);
    statusEl.textContent = ok
      ? 'Restored snapshot via importLayoutJson()!'
      : 'Invalid JSON.';
  });

  resetBtn.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  return {
    update: syncDom,
  };
};

export default PersistenceStudioPanel;

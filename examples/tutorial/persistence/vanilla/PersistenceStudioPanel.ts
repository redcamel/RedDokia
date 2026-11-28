import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM studio panel combining `storageKey` auto-save, JSON snapshot export/import, and `resetLayout()`.
 * [KO] `storageKey` 자동 저장, JSON 스냅샷 내보내기/복원, 초기화를 제어하는 순수 DOM 스튜디오 패널입니다.
 */
const PersistenceStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="height: 100%; display: flex; flex-direction: column; padding: 20px; box-sizing: border-box">
      <h3 style="margin-top: 0">Persistence Studio</h3>
      <ul>
        <li><code>storageKey="reddokia-tutorial-persistence-v1"</code> auto-saves to <code>localStorage</code></li>
        <li data-status>Auto-saved via storageKey="reddokia-tutorial-persistence-v1".</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-export>Export JSON</button>
        <button type="button" data-import>Import JSON</button>
        <button type="button" data-reset>Reset Layout</button>
      </div>
      <textarea
        data-textarea
        placeholder='Click "Export JSON" to inspect serialized layout state...'
        style="flex: 1; min-height: 160px; width: 100%; box-sizing: border-box; margin-top: 12px; resize: none; font-family: var(--rd-font-mono, monospace); font-size: 13px; line-height: 1.5"
      ></textarea>
    </div>
  `;

  const exportBtn = container.querySelector<HTMLButtonElement>('[data-export]')!;
  const importBtn = container.querySelector<HTMLButtonElement>('[data-import]')!;
  const resetBtn = container.querySelector<HTMLButtonElement>('[data-reset]')!;
  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;
  const textareaEl = container.querySelector<HTMLTextAreaElement>('[data-textarea]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
  };

  syncDom(initialProps);

  exportBtn.addEventListener('click', () => {
    const exported = currentProps.controller.exportLayoutJson();
    textareaEl.value = exported;
    statusEl.textContent = `Exported ${exported.length} chars. Move tabs, then click Import!`;
  });

  importBtn.addEventListener('click', () => {
    const snapshotJson = textareaEl.value.trim();
    if (!snapshotJson) {
      statusEl.textContent = 'Click "Export JSON" first to capture a snapshot.';
      return;
    }
    const isRestored = currentProps.controller.importLayoutJson(snapshotJson);
    statusEl.textContent = isRestored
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

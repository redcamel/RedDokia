import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const TEXTAREA_STYLE =
  'flex:1;box-sizing:border-box;padding:14px 16px;border-radius:10px;border:1px solid var(--rd-border);background:var(--rd-panel-bg);color:var(--rd-text-main);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;resize:none;outline:none;min-height:160px;';

/**
 * [EN] Pure DOM panel mount handler for the JSON Snapshot Studio ('snap-serializer').
 * [KO] JSON 스냅샷 스튜디오('snap-serializer')를 위한 순수 DOM 마운트 핸들러입니다.
 */
const SnapSerializerPanel: RedDokiaViewMountHandler = (
  container,
  { controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 26 · Lossless JSON Snapshot</div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-export>Export JSON</button>
        <button type="button" class="rd-panel-btn" data-import>Import JSON</button>
        <button type="button" class="rd-panel-btn" data-reset>Reset Default</button>
      </div>
      <div class="rd-panel-mono-meta" data-status>Click "Export JSON" to capture current layout snapshot.</div>
      <textarea
        data-textarea
        placeholder='{ "__reddokiaSnapshot": true, ... }'
        style="${TEXTAREA_STYLE}"
      ></textarea>
    </div>
  `;

  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;
  const textareaEl =
    container.querySelector<HTMLTextAreaElement>('[data-textarea]')!;

  // [EN] Serialize current layout state into JSON
  // [KO] 현재 레이아웃 상태를 JSON으로 내보내기
  container.querySelector('[data-export]')!.addEventListener('click', () => {
    const exported = controller.exportLayoutJson();
    textareaEl.value = exported;
    statusEl.textContent = `Exported ${exported.length} chars. Rearrange panels, then click "Import JSON"!`;
  });

  // [EN] Restore layout state from JSON string
  // [KO] JSON 문자열로부터 레이아웃 상태 복원하기
  container.querySelector('[data-import]')!.addEventListener('click', () => {
    const raw = textareaEl.value.trim();
    if (!raw) {
      statusEl.textContent = 'Export or paste valid snapshot JSON first.';
      return;
    }
    const ok = controller.importLayoutJson(raw);
    statusEl.textContent = ok
      ? 'Snapshot restored via importLayoutJson()!'
      : 'Invalid snapshot JSON.';
  });

  // [EN] Reset layout back to `defaultLayout`
  // [KO] 기본 레이아웃(`defaultLayout`)으로 초기화
  container.querySelector('[data-reset]')!.addEventListener('click', () => {
    controller.resetLayout();
  });
};

export default SnapSerializerPanel;

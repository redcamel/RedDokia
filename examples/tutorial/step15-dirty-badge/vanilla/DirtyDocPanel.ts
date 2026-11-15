import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the dirty-tracked JSON document ('config-doc').
 * [KO] 미저장 표시(`●`)를 제어하는 JSON 문서 패널('config-doc')용 순수 DOM 마운트 핸들러입니다.
 */
const DirtyDocPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <div class="rd-panel-row">
          <span class="rd-panel-title">AppConfig.json</span>
          <span class="rd-panel-pill" data-pill></span>
        </div>
        <button type="button" data-save-btn>Save Changes</button>
      </div>
      <textarea class="rd-panel-textarea" data-textarea>{\n  "msaa": 4,\n  "hdrToneMapping": "aces"\n}</textarea>
    </div>
  `;

  const pillEl = container.querySelector<HTMLElement>('[data-pill]')!;
  const saveBtn = container.querySelector<HTMLButtonElement>('[data-save-btn]')!;
  const textareaEl = container.querySelector<HTMLTextAreaElement>('[data-textarea]')!;

  // [EN] Clear the dirty indicator on the 'config-doc' tab
  // [KO] 'config-doc' 탭의 미저장(dirty) 표시 해제
  saveBtn.addEventListener('click', () => {
    currentProps.controller.setViewDirty('config-doc', false);
  });

  // [EN] Typing in the editor marks the tab as dirty (`dirty: true`)
  // [KO] 에디터 내용을 수정하면 즉시 탭을 미저장 상태(`dirty: true`)로 전환
  textareaEl.addEventListener('input', () => {
    currentProps.controller.setViewDirty('config-doc', true);
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isDirty = Boolean(p.viewSpec?.dirty);
    pillEl.textContent = isDirty ? '● Unsaved' : '✓ Saved';
    pillEl.style.color = isDirty
      ? 'var(--rd-accent-teal)'
      : 'var(--rd-text-muted)';
    saveBtn.className = isDirty
      ? 'rd-panel-btn rd-panel-btn--primary'
      : 'rd-panel-btn';
    saveBtn.style.borderColor = isDirty ? '' : 'var(--rd-border)';
    saveBtn.style.color = isDirty ? '' : 'var(--rd-text-muted)';
  };

  syncDOM(initialProps);

  return {
    update: nextProps => {
      syncDOM(nextProps);
    },
  };
};

export default DirtyDocPanel;

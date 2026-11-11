import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const DISABLED_STYLE =
  'color:var(--rd-text-muted);opacity:0.5;cursor:not-allowed;';

/**
 * [EN] Pure DOM panel mount handler for the Layout Time Machine ('tm-main').
 * [KO] 레이아웃 타임머신('tm-main')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const TmMainPanel: RedDokiaViewMountHandler = (
  container,
  { controller, groupId }
) => {
  let currentGroupId = groupId;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 27 · Layout Time Machine (Undo / Redo)</div>
      <div class="rd-panel-mono-card">
        canUndoLayout(): <strong data-can-undo>false</strong> · canRedoLayout(): <strong data-can-redo>false</strong>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-split>splitGroup('horizontal')</button>
        <button type="button" class="rd-panel-btn" data-toggle-left>toggleLeftColumn()</button>
      </div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-undo>← undoLayout() (Alt+Z)</button>
        <button type="button" class="rd-panel-btn" data-redo>redoLayout() (Alt+Shift+Z) →</button>
      </div>
    </div>
  `;

  const canUndoEl = container.querySelector<HTMLElement>('[data-can-undo]')!;
  const canRedoEl = container.querySelector<HTMLElement>('[data-can-redo]')!;
  const undoBtn = container.querySelector<HTMLButtonElement>('[data-undo]')!;
  const redoBtn = container.querySelector<HTMLButtonElement>('[data-redo]')!;

  const syncHistoryState = () => {
    const canUndo = controller.canUndoLayout();
    const canRedo = controller.canRedoLayout();
    canUndoEl.textContent = String(canUndo);
    canRedoEl.textContent = String(canRedo);
    undoBtn.disabled = !canUndo;
    redoBtn.disabled = !canRedo;
    undoBtn.setAttribute('style', canUndo ? '' : DISABLED_STYLE);
    redoBtn.setAttribute('style', canRedo ? '' : DISABLED_STYLE);
  };

  syncHistoryState();

  // [EN] Mutate layout tree and sync undo/redo buttons
  // [KO] 레이아웃 구조 변경 및 Undo/Redo 버튼 상태 동기화
  container.querySelector('[data-split]')!.addEventListener('click', () => {
    if (currentGroupId) {
      controller.splitGroup(currentGroupId, 'horizontal');
      syncHistoryState();
    }
  });

  container
    .querySelector('[data-toggle-left]')!
    .addEventListener('click', () => {
      controller.toggleLeftColumn();
      syncHistoryState();
    });

  undoBtn.addEventListener('click', () => {
    controller.undoLayout();
    syncHistoryState();
  });

  redoBtn.addEventListener('click', () => {
    controller.redoLayout();
    syncHistoryState();
  });

  return {
    update: ({ groupId: nextGroupId }) => {
      currentGroupId = nextGroupId;
      syncHistoryState();
    },
  };
};

export default TmMainPanel;

import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler demonstrating inline tab rename and `controller.renameView()`.
 * [KO] 인라인 탭 이름 변경 및 `controller.renameView()`를 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const InlineRenamePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;
  let lastSyncedTitle = initialProps.viewSpec?.title ?? initialProps.viewId;
  const isRenamable = initialProps.viewSpec?.renamable !== false;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title>${lastSyncedTitle}</span>
        <span
          style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); color: ${
            isRenamable ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
          }"
        >
          ${isRenamable ? 'renamable: true' : 'renamable: false (Locked)'}
        </span>
      </div>

      <div class="rd-panel-body">
        ${
          isRenamable
            ? 'Double-click this tab header, press F2 while the tab is focused, or right-click the tab to rename inline.'
            : 'This configuration tab sets renamable: false, preventing accidental inline title edits.'
        }
      </div>

      ${
        isRenamable
          ? `
        <div style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; align-items: center; gap: 8px; flex-wrap: wrap">
          <input
            type="text"
            data-input
            value="${lastSyncedTitle}"
            style="min-height: 36px; box-sizing: border-box; padding: 8px 14px; border-radius: 8px; border: 1px solid var(--rd-border); color: var(--rd-text-main); font-family: var(--rd-font-mono); font-size: 13.5px; outline: none; background: var(--rd-editor-bg)"
          />
          <button
            type="button"
            data-rename-btn
            style="min-height: 34px; padding: 8px 14px; border-radius: 8px; font-size: 13px; font-weight: 600; cursor: pointer; background: var(--rd-accent); border: 1px solid var(--rd-accent); color: var(--rd-text-on-accent, #ffffff); font-family: var(--rd-font-mono)"
          >
            controller.renameView()
          </button>
        </div>
      `
          : ''
      }
    </div>
  `;

  const titleEl = container.querySelector('[data-title]')!;
  const inputEl = container.querySelector<HTMLInputElement>('[data-input]');
  const renameBtn = container.querySelector<HTMLButtonElement>('[data-rename-btn]');

  if (inputEl && renameBtn) {
    // [EN] Programmatically rename the view and fire `onRenameView`
    // [KO] 프로그래밍 방식으로 뷰 제목을 변경하고 `onRenameView` 콜백 트리거
    renameBtn.addEventListener('click', () => {
      const next = inputEl.value.trim();
      if (next) {
        currentProps.controller.renameView(currentProps.viewId, next);
      }
    });
  }

  return {
    update: nextProps => {
      currentProps = nextProps;
      const nextTitle = nextProps.viewSpec?.title ?? nextProps.viewId;
      titleEl.textContent = nextTitle;
      if (inputEl && nextTitle !== lastSyncedTitle) {
        lastSyncedTitle = nextTitle;
        inputEl.value = nextTitle;
      }
    },
  };
};

export default InlineRenamePanel;

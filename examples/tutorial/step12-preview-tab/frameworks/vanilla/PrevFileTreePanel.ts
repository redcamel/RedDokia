import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

const FILES = [
  { id: 'prev-file-a', name: 'src/renderer.ts' },
  { id: 'prev-file-b', name: 'src/cameraRig.ts' },
  { id: 'prev-file-c', name: 'shaders/lighting.wgsl' },
];

/**
 * [EN] Pure DOM panel mount handler for the file explorer ('prev-file-tree').
 * [KO] 파일 탐색기 패널('prev-file-tree')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const PrevFileTreePanel: RedDokiaViewMountHandler = (
  container,
  { controller }
) => {
  container.innerHTML = `
    <div class="rd-panel-root rd-panel-root--alt">
      <div class="rd-panel-mono-meta">1-CLICK = PREVIEW · 2-CLICK = KEEP OPEN</div>
      <div class="rd-panel-col">
        ${FILES.map(
          file => `
          <button
            type="button"
            data-file-id="${file.id}"
            style="padding: 8px 14px; border-radius: 8px; font-size: 13px; cursor: pointer; background: var(--rd-group-header-bg); color: var(--rd-text-main); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); min-height: 36px; text-align: left; font-weight: 500"
          >
            ${file.name}
          </button>
        `
        ).join('')}
      </div>
    </div>
  `;

  const buttons = container.querySelectorAll<HTMLButtonElement>('[data-file-id]');
  for (const btn of Array.from(buttons)) {
    const fileId = btn.getAttribute('data-file-id')!;
    // [EN] Single-click reuses the transient italic preview tab slot
    // [KO] 단일 클릭 시 이탤릭체 임시 프리뷰 탭 슬롯을 재사용하여 열기
    btn.addEventListener('click', () => {
      controller.openView(fileId, {
        targetGroupId: 'prev-editor-stage',
        preview: true,
      });
    });
    // [EN] Double-click promotes the view to a permanent tab
    // [KO] 더블 클릭 시 해당 뷰를 영구 탭으로 즉시 승격
    btn.addEventListener('dblclick', () => {
      controller.openView(fileId, {
        targetGroupId: 'prev-editor-stage',
        preview: false,
      });
      controller.promotePreviewView(fileId);
    });
  }
};

export default PrevFileTreePanel;

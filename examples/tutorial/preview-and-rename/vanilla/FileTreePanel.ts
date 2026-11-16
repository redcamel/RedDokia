import type { RedDokiaViewMountHandler } from 'reddokia';

const FILES = [
  { id: 'file-a', name: 'Document A' },
  { id: 'file-b', name: 'Document B' },
  { id: 'file-c', name: 'Document C' },
];

/**
 * [EN] Pure DOM panel mount handler for the file tree ('file-tree').
 * [KO] 파일 트리 패널('file-tree')을 위한 순수 DOM 마운트 핸들러입니다.
 */
const FileTreePanel: RedDokiaViewMountHandler = (
  container,
  { controller }
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>File Tree</h3>
      <ul>
        <li><strong>1-Click</strong>: Open as italic preview (<code>preview: true</code>)</li>
        <li><strong>2-Click</strong>: Keep open permanently</li>
      </ul>
      <div style="display: flex; flex-direction: column; gap: 8px">
        ${FILES.map(
          (file) => `
          <button type="button" data-file-id="${file.id}" style="text-align: left">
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
    btn.addEventListener('click', () => {
      controller.openView(fileId, {
        targetGroupId: 'contents',
        preview: true,
      });
    });
    btn.addEventListener('dblclick', () => {
      controller.openView(fileId, {
        targetGroupId: 'contents',
        preview: false,
      });
      controller.promotePreviewView(fileId);
    });
  }
};

export default FileTreePanel;

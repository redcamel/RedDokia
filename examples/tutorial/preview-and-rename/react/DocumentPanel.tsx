import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Document editor panel demonstrating both preview tab promotion (`promotePreviewView`) and inline tab rename (`F2` / `renameView`).
 * [KO] 프리뷰 탭 영구 승격(`promotePreviewView`)과 탭 이름 변경(`F2` / `renameView`)을 함께 시연하는 에디터 패널입니다.
 */
export default function DocumentPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isPreview = Boolean(viewSpec?.preview);
  const title = viewSpec?.title ?? viewId;

  return (
    <div style={{ padding: 20 }}>
      <h3>{title}</h3>
      <ul>
        <li>
          <code>preview: {String(isPreview)}</code> —{' '}
          {isPreview
            ? 'Transient italic preview slot (reused on 1-click in Explorer)'
            : 'Permanent tab (kept open when browsing other files)'}
        </li>
        <li>
          <code>renamable: true</code> — Press <code>F2</code> or double-click the tab header to rename inline
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {isPreview && (
          <button
            type="button"
            onClick={() => controller.promotePreviewView(viewId)}
          >
            Promote Preview Tab (promotePreviewView)
          </button>
        )}
        <button
          type="button"
          onClick={() => controller.renameView(viewId, 'RenamedFile.ts')}
        >
          Rename to &ldquo;RenamedFile.ts&rdquo;
        </button>
      </div>
    </div>
  );
}

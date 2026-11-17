import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Document editor panel demonstrating preview tab promotion (`promotePreviewView`) and runtime title update (`updateView`).
 * [KO] 프리뷰 탭 영구 승격(`promotePreviewView`)과 런타임 탭 제목 변경(`updateView`)을 함께 시연하는 에디터 패널입니다.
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
            ? 'Transient italic preview slot (reused on 1-click in Explorer; double-click tab to keep open)'
            : 'Permanent tab (kept open when browsing other files)'}
        </li>
        <li>
          <code>updateView(id, &#123; title &#125;)</code> — Updates the tab title programmatically at runtime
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
          onClick={() =>
            controller.updateView(viewId, { title: 'RenamedFile.ts' })
          }
        >
          Rename to &ldquo;RenamedFile.ts&rdquo;
        </button>
      </div>
    </div>
  );
}

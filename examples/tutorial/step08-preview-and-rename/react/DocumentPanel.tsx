import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{title}</span>
        <div className="rd-panel-row">
          <span
            className={`rd-panel-badge rd-panel-pill ${
              isPreview ? 'rd-panel-badge--teal' : 'rd-panel-badge--accent'
            }`}
          >
            {isPreview ? 'preview: true (Italic)' : 'Permanent Tab'}
          </span>
          <span className="rd-panel-badge rd-panel-pill">
            renamable: true (F2)
          </span>
        </div>
      </div>

      <ul className="rd-panel-list">
        <li>
          {isPreview
            ? 'Preview tab (preview: true) — Single-click in Explorer reuses this italic slot; double-click to keep open'
            : 'Permanent tab — Stays open while browsing other files in Explorer'}
        </li>
        <li>
          Inline rename (<code className="rd-panel-inline-code">renamable: true</code>) — Press <code className="rd-panel-inline-code">F2</code> on the focused tab header or click Rename below
        </li>
      </ul>

      <div className="rd-panel-row">
        {isPreview && (
          <button
            type="button"
            className="rd-panel-btn rd-panel-btn--primary"
            onClick={() => controller.promotePreviewView(viewId)}
          >
            Promote Preview Tab (promotePreviewView)
          </button>
        )}
        <button
          type="button"
          className="rd-panel-btn rd-panel-btn--mono"
          onClick={() => controller.renameView(viewId, 'RenamedFile.ts')}
        >
          Rename to &ldquo;RenamedFile.ts&rdquo;
        </button>
      </div>
    </div>
  );
}

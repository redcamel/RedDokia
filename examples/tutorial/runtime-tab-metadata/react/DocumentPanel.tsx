import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 */
export default function DocumentPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  const isPreview = false;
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
          >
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

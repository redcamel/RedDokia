import type { RedDokiaViewRenderProps } from 'reddokia';

export default function EditorPanel({
  viewId,
  viewSpec,
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  const siblingId = viewId === 'editor-a' ? 'editor-b' : 'editor-a';
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSpec?.title ?? viewId}</h3>
      <ul>
        <li>
          Stacked in <code>{"center: ['editor-a', 'editor-b']"}</code> (
          {Math.round(width)} × {Math.round(height)}px)
        </li>
        <li>
          Drag any tab header onto another tab bar to merge or reorder tabs
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => controller.activateView(siblingId)}>
          Switch to {siblingId === 'editor-a' ? 'Editor A' : 'Editor B'}
        </button>
        <button type="button" onClick={() => controller.resetLayout()}>
          Reset Layout
        </button>
      </div>
    </div>
  );
}

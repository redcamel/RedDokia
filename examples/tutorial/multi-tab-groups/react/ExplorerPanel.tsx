import type { RedDokiaViewRenderProps } from 'reddokia';

export default function ExplorerPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Explorer</h3>
      <ul>
        <li>
          Slot: <code>left</code> ({Math.round(width)} × {Math.round(height)}px)
        </li>
        <li>
          <code>closable: false</code> hides the tab close (<code>×</code>)
          button
        </li>
        <li>
          <code>icon: RedDokiaIcons.FolderTree</code> renders a built-in tab icon
        </li>
      </ul>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        <button type="button" onClick={() => controller.openView('editor-a')}>
          Focus Editor A
        </button>
        <button type="button" onClick={() => controller.openView('editor-b')}>
          Focus Editor B
        </button>
      </div>
    </div>
  );
}

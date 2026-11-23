import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function InspectorPanel({
  controller,
  layoutState,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 12, fontSize: 13, display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div>
        Active Group: <code>{layoutState.activeGroupId}</code>
      </div>
      <div>
        Theme: <code>{layoutState.themeId}</code>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 4 }}>
        <button
          type="button"
          onClick={() => controller.updateView('editor-app', { badge: '3' })}
        >
          Badge: 3
        </button>
        <button
          type="button"
          onClick={() => controller.updateView('editor-app', { badge: undefined })}
        >
          Clear Badge
        </button>
        <button
          type="button"
          onClick={() => controller.togglePinView('editor-app')}
        >
          Toggle Pin
        </button>
      </div>
    </div>
  );
}

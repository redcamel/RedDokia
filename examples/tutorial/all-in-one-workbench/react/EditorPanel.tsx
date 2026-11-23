import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function EditorPanel({
  viewId,
  viewSpec,
  params,
  controller,
}: RedDokiaViewRenderProps<{ filename?: string; code?: string }>) {
  const initialCode =
    params?.code ??
    'export function App() {\n  // Edit text to trigger dirty ● & async close guard\n  return <RedDokia />;\n}\n';
  const [text, setText] = useState(initialCode);
  const isDirty = Boolean(viewSpec?.dirty);

  return (
    <div
      style={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        padding: 12,
        gap: 8,
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <strong style={{ fontSize: 13 }}>
          {params?.filename || viewSpec?.title || viewId}
          {isDirty ? ' (unsaved)' : ''}
        </strong>
        <button
          type="button"
          disabled={!isDirty}
          onClick={() => controller.updateView(viewId, { dirty: false })}
        >
          Save
        </button>
      </div>
      <textarea
        data-testid={`editor-textarea-${viewId}`}
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          if (!isDirty) {
            controller.updateView(viewId, { dirty: true });
          }
        }}
        style={{
          flex: 1,
          width: '100%',
          resize: 'none',
          fontFamily: 'monospace',
          fontSize: 12,
          padding: 10,
          borderRadius: 6,
          background: 'rgba(0,0,0,0.2)',
          color: 'inherit',
          border: '1px solid var(--rd-border)',
          boxSizing: 'border-box',
        }}
      />
    </div>
  );
}

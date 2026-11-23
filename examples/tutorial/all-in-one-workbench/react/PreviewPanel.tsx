import { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function PreviewPanel({
  viewId,
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  const [count, setCount] = useState(0);

  return (
    <div style={{ padding: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ fontSize: 12, opacity: 0.75 }}>
        Zero-Unmount Keep-Alive Preview ({Math.round(width)} × {Math.round(height)}px)
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button type="button" onClick={() => setCount((c) => c + 1)}>
          Count: {count}
        </button>
        <button type="button" onClick={() => controller.floatView(viewId)}>
          Float
        </button>
        <button type="button" onClick={() => controller.popoutView(viewId)}>
          Pop-out
        </button>
      </div>
    </div>
  );
}

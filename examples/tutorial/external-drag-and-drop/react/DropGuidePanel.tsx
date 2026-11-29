import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Sidebar guide summarizing pointer-based `startExternalDrag()` docking and active dropped tab count.
 * [KO] 포인터 기반 `startExternalDrag()` 도킹 방법과 생성된 탭 개수를 표시하는 사이드바 패널입니다.
 */
export default function DropGuidePanel({ layoutState }: RedDokiaViewRenderProps) {
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  return (
    <div style={{ padding: 18, lineHeight: 1.65 }}>
      <h3 style={{ margin: '0 0 8px' }}>Pointer Drag Guide</h3>
      <p style={{ margin: '0 0 10px', opacity: 0.85 }}>
        The top bar triggers <code>controller.startExternalDrag()</code> on
        pointer down to dock new tabs into{' '}
        <code>layoutState.runtimeViews</code>. Dropped tabs:{' '}
        <strong>{runtimeCount}</strong>.
      </p>
      <p style={{ margin: 0, fontSize: 14, opacity: 0.65 }}>
        Try grabbing <strong>Chart Widget</strong> in the top bar and dropping
        onto any docking zone preview (center, left, right, top, or bottom).
      </p>
    </div>
  );
}

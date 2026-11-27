import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right EdgeBar panel: tests single-tab & multi-tab EdgeBar floating (flat header, no close ×, Dock Back to EdgeBar).
 * [KO] 우측 에지바 패널: 단일·멀티 탭 에지바 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트합니다.
 */
export default function EdgeBarFloatPanel({
  viewId,
  viewSchema,
  groupId,
  isFloating,
  isPopout,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>3. {viewSchema?.title ?? viewId}</h3>
      <ul>
        <li>Floats with a flat tool-window header (single) and no close (×) button</li>
        <li>
          <code>isFloating</code>: <strong>{String(Boolean(isFloating))}</strong> ·{' '}
          <code>isPopout</code>: <strong>{String(Boolean(isPopout))}</strong>
        </li>
        <li>Cannot be dropped into main content panels — returns to its EdgeBar</li>
      </ul>
      {!isPopout &&
        (isFloating && groupId ? (
          <button
            type="button"
            onClick={() => controller.redockFloatingGroup(groupId)}
          >
            Dock Back to EdgeBar
          </button>
        ) : (
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" onClick={() => controller.floatView(viewId)}>
              Float EdgeBar Tab
            </button>
            <button
              type="button"
              onClick={() => controller.floatGroup('rightTopEdgeBar')}
            >
              Float EdgeBar Group
            </button>
          </div>
        ))}
    </div>
  );
}

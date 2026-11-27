import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Right EdgeBar panel: tests single tool-window EdgeBar floating (flat header, no close ×, Dock Back to EdgeBar).
 * [KO] 우측 에지바 패널: 단일 도구 창 에지바 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트합니다.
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
        <li>Floats with a flat tool-window header and no close (×) button</li>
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
          <button type="button" onClick={() => controller.floatView(viewId)}>
            Float EdgeBar Panel
          </button>
        ))}
    </div>
  );
}

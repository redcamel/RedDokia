import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left docked sidebar panel ('explorer') configured via `leftTopEdgeBar`.
 * [KO] 중앙 영역을 분할하며 열리는 좌측 고정 도킹 사이드바 패널입니다.
 */
export default function ExplorerPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Explorer</h3>
      <ul>
        <li>
          Slot: <code>leftTopEdgeBar</code> (<strong>Pinned Grid Dock</strong>)
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Resizes the center editor width when expanded or collapsed</li>
      </ul>
    </div>
  );
}

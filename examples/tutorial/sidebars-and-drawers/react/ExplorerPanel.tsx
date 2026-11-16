import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left push sidebar panel ('explorer') docked in the `left-top` EdgeSlot.
 * [KO] `left-top` 슬롯에 배치되어 중앙 에디터 영역을 밀어내며 열리는 좌측 사이드바 패널입니다.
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
          Slot: <code>left-top</code> (Push Sidebar)
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Toggling via the left EdgeBar rail resizes the center grid</li>
      </ul>
    </div>
  );
}

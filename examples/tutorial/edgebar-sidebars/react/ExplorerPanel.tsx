import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left EdgeBar tool window ('explorer') pinned to the `left-top` EdgeSlot.
 * [KO] `leftEdgeBar`에 등록되어 좌측 아이콘 레일과 연동되는 탐색기 툴 윈도우입니다.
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
          Slot: <code>left-top</code> (<code>leftEdgeBar</code>)
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Click the left EdgeBar icon or header minus button to collapse</li>
      </ul>
    </div>
  );
}

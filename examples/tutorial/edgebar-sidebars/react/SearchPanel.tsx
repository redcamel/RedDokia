import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Left EdgeBar tool window ('search') pinned to the `left-top` EdgeSlot.
 * [KO] `leftEdgeBar`의 두 번째 아이콘으로 등록된 검색 툴 윈도우입니다.
 */
export default function SearchPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Search</h3>
      <ul>
        <li>
          Slot: <code>left-top</code> (<code>leftEdgeBar[1]</code>)
        </li>
        <li>
          Size: {Math.round(width)} × {Math.round(height)}px
        </li>
        <li>Switch between Explorer, Search, and Source Control from the left EdgeBar rail</li>
      </ul>
    </div>
  );
}

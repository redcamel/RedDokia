import type { RedDokiaViewRenderProps } from 'reddokia';

/**
 * [EN] Bottom push panel ('terminal') docked in the `bottom` EdgeSlot.
 * [KO] `bottom` 슬롯에 배치되어 하단 EdgeBar 레일과 연동되는 터미널 패널입니다.
 */
export default function TerminalPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>Terminal</h3>
      <ul>
        <li>
          Slot: <code>bottom</code> (Push Panel)
        </li>
        <li>
          Viewport: {Math.round(width)} × {Math.round(height)}px
        </li>
      </ul>
    </div>
  );
}

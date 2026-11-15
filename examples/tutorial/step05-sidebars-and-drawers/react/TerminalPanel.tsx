import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Bottom push panel ('terminal') docked in the `bottom` EdgeSlot.
 * [KO] `bottom` 슬롯에 배치되어 하단 EdgeBar 레일과 연동되는 터미널 패널('terminal')입니다.
 */
export default function TerminalPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-mono-card">
        <div style={{ color: 'var(--rd-color-success)', fontWeight: 600 }}>
          $ reddokia dev --port 5173 (bottom push slot)
        </div>
        <div style={{ marginTop: 4, color: 'var(--rd-text-muted)' }}>
          Terminal viewport: {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
    </div>
  );
}

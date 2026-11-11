import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const SPACED_BODY_STYLE = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 10,
} as const;

/**
 * [EN] Right AI Copilot drawer panel ('drawer-copilot') at `right-top` with Dock / Drawer mode toggle.
 * [KO] 우상단(`right-top`) 슬라이드 오버 AI 코파일럿 패널('drawer-copilot'): 도킹 그리드 ↔ 드로어 모드 전환 지원.
 */
export default function DrawerCopilotPanel({
  width,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            SLIDE-OVER · right-top ({Math.round(width)}px)
          </span>
        </div>
        <p style={SPACED_BODY_STYLE}>
          Drag the inner drawer edge to resize width, or click outside to
          dismiss.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlotDrawer('right-top')}
        >
          Switch Dock / Drawer Mode
        </button>
      </div>
    </div>
  );
}

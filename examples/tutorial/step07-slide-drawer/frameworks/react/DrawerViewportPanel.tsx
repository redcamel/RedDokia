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
 * [EN] Primary render viewport ('drawer-viewport') demonstrating 0px CenterStage layout shift when Slide-Over Drawers open.
 * [KO] 오버레이 드로어가 열려도 0px 레이아웃 시프트(크기 불변)를 유지하는 중앙 뷰포트 패널('drawer-viewport')입니다.
 */
export default function DrawerViewportPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            ZERO LAYOUT-SHIFT OVERLAY DRAWERS
          </span>
        </div>
        <div className="rd-panel-hero">
          CenterStage Width: {Math.round(width)}px
        </div>
        <p style={SPACED_BODY_STYLE}>
          Open either Slide-Over Drawer below or from the EdgeBar — CenterStage
          stays at {Math.round(width)} × {Math.round(height)}px with 0px reflow!
        </p>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlot('left-top')}
        >
          Toggle Left Assets Drawer
        </button>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlot('right-top')}
        >
          Toggle Right Copilot Drawer
        </button>
      </div>
    </div>
  );
}

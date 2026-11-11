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
 * [EN] Left Asset Browser drawer panel ('drawer-assets') at `left-top` with Dock / Drawer mode toggle.
 * [KO] 좌상단(`left-top`) 슬라이드 오버 에셋 브라우저 패널('drawer-assets'): 도킹 그리드 ↔ 드로어 모드 전환 지원.
 */
export default function DrawerAssetsPanel({
  width,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            SLIDE-OVER · left-top ({Math.round(width)}px)
          </span>
        </div>
        <p style={SPACED_BODY_STYLE}>
          Floats above CenterStage without resizing WebGPU/Canvas viewports
          underneath.
        </p>
      </div>
      <div>
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.toggleEdgeSlotDrawer('left-top')}
        >
          Switch Dock / Drawer Mode
        </button>
      </div>
    </div>
  );
}

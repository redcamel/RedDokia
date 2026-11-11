import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Bottom-right panel ('split-gamma') inside the nested vertical column split.
 * [KO] 우측 중첩 세로 분할의 하단 패널('split-gamma'): 실시간 크기 표시 및 우측 세로 분할 균등 정렬.
 */
export default function SplitGammaPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            type: &apos;col&apos; (Bottom) · weight: 45
          </span>
        </div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
      <div className="rd-panel-row">
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.equalizeSplit('basic-right-col')}
        >
          Equalize Right Col
        </button>
      </div>
    </div>
  );
}

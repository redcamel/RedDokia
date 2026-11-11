import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Top-right panel ('split-beta') inside the nested vertical column split.
 * [KO] 우측 중첩 세로 분할의 상단 패널('split-beta'): 실시간 크기 표시 및 우측 세로 분할 균등 정렬.
 */
export default function SplitBetaPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            type: &apos;col&apos; (Top) · weight: 55
          </span>
        </div>
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Equalize the nested vertical column split ('basic-right-col') to 50:50
          [KO] 우측 중첩 세로 분할('basic-right-col')의 상하 비율을 50:50으로 균등 배분
        */}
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

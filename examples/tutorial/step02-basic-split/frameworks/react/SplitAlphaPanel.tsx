import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Left column panel ('split-alpha') displaying live dimensions and root row equalization.
 * [KO] 좌측 컬럼 패널('split-alpha'): 실시간 픽셀 크기 표시 및 루트 가로 분할 균등 정렬 버튼 제공.
 */
export default function SplitAlphaPanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            type: &apos;row&apos; (Left) · weight: 45
          </span>
        </div>
        {/*
          [EN] Live pixel dimensions updated at 120fps during sash drag
          [KO] 분할선(Sash) 드래그 시 120fps로 갱신되는 실시간 크기
        */}
        <div className="rd-panel-hero">
          {Math.round(width)} × {Math.round(height)}px
        </div>
      </div>
      <div className="rd-panel-row">
        {/*
          [EN] Equalize the horizontal root split ('basic-root') to 50:50
          [KO] 루트 가로 분할('basic-root')의 비율을 50:50으로 균등 배분
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.equalizeSplit('basic-root')}
        >
          Equalize Root Row
        </button>
      </div>
    </div>
  );
}

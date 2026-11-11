import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Every panel automatically receives live `width`, `height`, and the `controller` API via props.
 * [KO] 모든 패널 컴포넌트는 실시간 픽셀 크기(`width`, `height`)와 제어 API(`controller`)를 Props로 자동 주입받습니다.
 */
export default function WelcomePanel({
  width,
  height,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div className="rd-panel-col">
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">
            STEP 01 · QUICKSTART
          </span>
        </div>
        <h3 className="rd-panel-title">Declarative 2-Pane Workbench</h3>
        <p className="rd-panel-body">
          Drag the center sash to resize at 120fps, or drag tabs between groups
          to re-dock.
        </p>
      </div>
      <div className="rd-panel-row-between">
        {/*
          [EN] Live panel dimensions updated at 120fps
          [KO] 리사이즈 시 120fps로 갱신되는 실시간 패널 크기
        */}
        <code className="rd-panel-code-readout">
          {Math.round(width)} × {Math.round(height)}px
        </code>
        {/*
          [EN] Programmatically equalize the root split to 50:50
          [KO] 컨트롤러 API로 루트 분할 비율을 50:50 균등 정렬
        */}
        <button
          type="button"
          className="rd-panel-btn"
          onClick={() => controller.equalizeSplit('qs-root')}
        >
          Equalize 50:50
        </button>
      </div>
    </div>
  );
}

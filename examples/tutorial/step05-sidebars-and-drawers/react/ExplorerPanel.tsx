import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Left push sidebar panel ('explorer') docked in the `left-top` EdgeSlot.
 * [KO] `left-top` 슬롯에 배치되어 중앙 에디터 영역을 밀어내며 열리는 좌측 사이드바 패널('explorer')입니다.
 */
export default function ExplorerPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--teal">
            PUSH SIDEBAR · left-top
          </span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          Explorer ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Collapsing or expanding this sidebar via the left EdgeBar rail resizes the main editor grid.
        </p>
      </div>
    </div>
  );
}

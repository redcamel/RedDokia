import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Protected CenterStage panel ('resp-center-view') displaying live dimensions during responsive collapse.
 * [KO] 반응형 자동 접힘 동작 중에도 항상 유지되는 CenterStage 패널('resp-center-view')입니다.
 */
export default function RespCenterPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">
        Step 28 · Responsive Auto-Collapse
      </div>
      <div className="rd-panel-mono-card">
        Protected CenterStage:{' '}
        <strong>
          {Math.round(width)} × {Math.round(height)} px
        </strong>
      </div>
      <div className="rd-panel-body">
        Use the width simulator bar above: below <strong>920px</strong> the
        Right sidebar collapses first; below <strong>680px</strong> Left
        collapses too, with +32px hysteresis on expand!
      </div>
    </div>
  );
}

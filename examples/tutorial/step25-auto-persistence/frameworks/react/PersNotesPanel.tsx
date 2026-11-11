import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Scratchpad panel ('pers-notes') showing live pixel bounds across splits or floating windows.
 * [KO] 분할 또는 플로팅 상태에서 실시간 픽셀 크기를 표시하는 Scratchpad 패널('pers-notes')입니다.
 */
export default function PersNotesPanel({
  width,
  height,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Scratchpad</strong>
      <div className="rd-panel-mono-card">
        Current Bounds: {Math.round(width)} × {Math.round(height)} px
      </div>
    </div>
  );
}

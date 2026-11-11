import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Bottom console panel ('resp-bottom-view') that auto-hides when workspace height drops below 480px.
 * [KO] 워크스페이스 높이가 480px 미만일 때 자동으로 숨겨지는 하단 콘솔 패널('resp-bottom-view')입니다.
 */
export default function RespBottomPanel({ height }: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Bottom Console</strong>
      <div className="rd-panel-mono-card">
        Auto-hides height &lt; 480px ({Math.round(height)}px)
      </div>
    </div>
  );
}

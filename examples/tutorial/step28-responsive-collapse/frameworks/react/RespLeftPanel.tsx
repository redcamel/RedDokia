import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Left sidebar panel ('resp-left-view') that auto-hides when workspace width drops below 680px.
 * [KO] 워크스페이스 폭이 680px 미만일 때 자동으로 숨겨지는 좌측 사이드바 패널('resp-left-view')입니다.
 */
export default function RespLeftPanel({ width }: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Left Sidebar</strong>
      <div className="rd-panel-mono-card">
        Auto-hides &lt; 680px ({Math.round(width)}px)
      </div>
    </div>
  );
}

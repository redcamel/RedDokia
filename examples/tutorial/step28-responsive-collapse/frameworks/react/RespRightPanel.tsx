import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Right inspector panel ('resp-right-view') that auto-hides when workspace width drops below 920px.
 * [KO] 워크스페이스 폭이 920px 미만일 때 가장 먼저 자동 숨김 처리되는 우측 인스펙터 패널('resp-right-view')입니다.
 */
export default function RespRightPanel({ width }: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Right Inspector</strong>
      <div className="rd-panel-mono-card">
        Auto-hides &lt; 920px ({Math.round(width)}px)
      </div>
    </div>
  );
}

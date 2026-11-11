import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Secondary document panel ('tm-doc-b') displaying its current host group ID across splits and undos.
 * [KO] 분할 및 실행 취소 시 현재 속한 호스트 그룹 ID를 표시하는 보조 문서 패널('tm-doc-b')입니다.
 */
export default function TmDocBPanel({ groupId }: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Secondary Doc</strong>
      <div className="rd-panel-mono-card">Hosted in group: {groupId}</div>
    </div>
  );
}

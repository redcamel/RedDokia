import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Right-hand drop target panel where `Keep-Alive State` can be docked without unmounting.
 * [KO] `Keep-Alive State` 탭을 드래그하거나 이동시켜 언마운트 여부를 검증하는 우측 드롭 타깃 패널입니다.
 */
export default function ZuDropTargetPanel({
  groupId,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Drop Target ({groupId})</strong>
      <div className="rd-panel-body">
        Drag <code className="rd-panel-inline-code">Keep-Alive State</code> here
        or float it — timer, input value, and DOM node stay mounted with{' '}
        <code className="rd-panel-inline-code">DOM Unmount = 0</code>.
      </div>
    </div>
  );
}

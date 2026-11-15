import type { RedDokiaViewRenderProps } from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Right dock target panel explaining how tabs can be moved across groups or torn off without unmounting.
 * [KO] 탭을 다른 그룹으로 옮기거나 플로팅 창으로 분리해도 상태가 유지됨을 안내하는 도킹 타겟 패널입니다.
 */
export default function DockTargetPanel({
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div className="rd-panel-root">
      <strong className="rd-panel-subheading">Dock Target Column</strong>
      <div className="rd-panel-body">
        Drag <code className="rd-panel-inline-code">Stateful Counter &amp; Input</code> here or detach this entire right column into a floating window:
      </div>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() =>
          controller.floatView('dock-target', {
            left: 140,
            top: 90,
            width: 300,
            height: 200,
          })
        }
      >
        Float &quot;Dock Target&quot;
      </button>
    </div>
  );
}

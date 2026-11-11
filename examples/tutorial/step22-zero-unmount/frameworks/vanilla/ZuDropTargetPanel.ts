import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for the right-hand Drop Target Zone (`zu-drop-target`).
 * [KO] 우측 드롭 타깃 영역(`zu-drop-target`)을 위한 순수 DOM 마운트 핸들러입니다.
 */
const ZuDropTargetPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading" data-heading></strong>
      <div class="rd-panel-body">
        Drag <code class="rd-panel-inline-code">Keep-Alive State</code> here or float it — timer, input value, and DOM node stay mounted with <code class="rd-panel-inline-code">DOM Unmount = 0</code>.
      </div>
    </div>
  `;

  const headingEl = container.querySelector<HTMLElement>('[data-heading]')!;
  const syncDom = (props: RedDokiaViewRenderProps) => {
    headingEl.textContent = `Drop Target (${props.groupId ?? 'floating'})`;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default ZuDropTargetPanel;

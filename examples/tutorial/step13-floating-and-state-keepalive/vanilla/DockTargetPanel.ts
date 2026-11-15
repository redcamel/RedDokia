import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM dock target panel in the right column.
 * [KO] 우측 컬럼의 도킹 타겟 순수 DOM 패널입니다.
 */
const DockTargetPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Dock Target Column</strong>
      <div class="rd-panel-body">
        Drag <code class="rd-panel-inline-code">Stateful Counter &amp; Input</code> here or detach this entire right column into a floating window:
      </div>
      <button type="button" class="rd-panel-btn" data-float-target>Float "Dock Target"</button>
    </div>
  `;

  const btn = container.querySelector<HTMLButtonElement>('[data-float-target]')!;
  btn.addEventListener('click', () => {
    currentProps.controller.floatView('dock-target', {
      left: 140,
      top: 90,
      width: 300,
      height: 200,
    });
  });

  return {
    update: (props: RedDokiaViewRenderProps) => {
      currentProps = props;
    },
  };
};

export default DockTargetPanel;

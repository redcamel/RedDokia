var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM control deck panel demonstrating OS window popout and dock-back APIs.
 * [KO] OS 윈도우 팝아웃 및 본체 재도킹 API를 시연하는 순수 DOM 컨트롤 패널입니다.
 */
const PopControlPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Pop Control</h3>
      <ul>
        <li>Detach tabs or groups into native OS browser windows via <code>window.open</code> while preserving component state</li>
        <li>Popped-out views: <strong data-status>[none]</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-pop-view>popoutView('monitor-a', { width: 540, height: 380 })</button>
        <button type="button" data-pop-group>popoutGroup('rightTopEdgeBar', { width: 620, height: 420 })</button>
        <button type="button" data-dock-back>dockBackPopoutView('monitor-a')</button>
      </div>
    </div>
  \`;

  const popViewBtn = container.querySelector<HTMLButtonElement>('[data-pop-view]')!;
  const popGroupBtn = container.querySelector<HTMLButtonElement>('[data-pop-group]')!;
  const dockBackBtn = container.querySelector<HTMLButtonElement>('[data-dock-back]')!;
  const statusEl = container.querySelector<HTMLElement>('[data-status]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const ids = props.controller.getPopoutViewIds();
    statusEl.textContent = \`[\${ids.length > 0 ? ids.join(', ') : 'none'}]\`;
  };

  syncDom(initialProps);

  popViewBtn.addEventListener('click', () => {
    currentProps.controller.popoutView('monitor-a', { width: 540, height: 380 });
  });

  popGroupBtn.addEventListener('click', () => {
    currentProps.controller.popoutGroup('rightTopEdgeBar', { width: 620, height: 420 });
  });

  dockBackBtn.addEventListener('click', () => {
    currentProps.controller.dockBackPopoutView('monitor-a');
  });

  return {
    update: syncDom,
  };
};

export default PopControlPanel;
`;export{e as default};
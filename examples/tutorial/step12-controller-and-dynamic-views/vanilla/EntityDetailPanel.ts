import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for `entity-template` reading `params.entityName` and `params.hp`.
 * [KO] `params.entityName`과 `params.hp`를 표시하는 `entity-template` 순수 DOM 마운트 핸들러입니다.
 */
const EntityDetailPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <div class="rd-panel-row">
          <strong class="rd-panel-subheading" data-title></strong>
          <span class="rd-panel-badge" data-id></span>
        </div>
        <button type="button" class="rd-panel-btn" data-dirty></button>
      </div>
      <div class="rd-panel-mono-card" data-summary></div>
      <pre style="padding:12px 14px;border-radius:8px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:12px;line-height:1.6;margin:0;overflow:auto;" data-params></pre>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const dirtyBtn = container.querySelector<HTMLButtonElement>('[data-dirty]')!;
  const summaryEl = container.querySelector<HTMLElement>('[data-summary]')!;
  const paramsEl = container.querySelector<HTMLElement>('[data-params]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const entityName = String(props.params?.entityName ?? 'UnknownEntity');
    const hp = Number(props.params?.hp ?? 100);
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    dirtyBtn.textContent = `Dirty: ${props.viewSpec?.dirty ? 'ON' : 'OFF'}`;
    summaryEl.innerHTML = `entityName: <strong>${entityName}</strong> · HP: <strong>${hp}</strong>`;
    paramsEl.textContent = JSON.stringify(props.params ?? {}, null, 2);
  };

  syncDom(initialProps);

  dirtyBtn.addEventListener('click', () => {
    currentProps.controller.setViewDirty(
      currentProps.viewId,
      !currentProps.viewSpec?.dirty
    );
  });

  return {
    update: syncDom,
  };
};

export default EntityDetailPanel;

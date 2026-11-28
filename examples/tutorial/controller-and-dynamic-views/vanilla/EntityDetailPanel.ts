import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel mount handler for `entity-template` reading `params.entityName` and `params.hp`.
 * [KO] `params.entityName`과 `params.hp`를 표시하는 `entity-template` 순수 DOM 마운트 핸들러입니다.
 */
const EntityDetailPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <pre data-params></pre>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const paramsEl = container.querySelector<HTMLElement>('[data-params]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    paramsEl.textContent = JSON.stringify(props.params ?? {}, null, 2);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default EntityDetailPanel;

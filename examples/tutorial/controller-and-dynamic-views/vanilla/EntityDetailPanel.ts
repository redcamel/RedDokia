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
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-title style="margin: 0 0 8px"></h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        Spawned from a reusable view template via <code>controller.openView(id, { templateId, params })</code>. The injected <code>params</code> payload is rendered below.
      </p>
      <pre data-params style="margin: 0 0 12px; padding: 10px 12px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); color: var(--rd-text-main); font-size: 13px; line-height: 1.5; overflow: auto"></pre>
      <p style="margin: 0; font-size: 14px; opacity: 0.65">
        Try clicking the toolbar buttons above to spawn more parameterized entity tabs or focus an existing one.
      </p>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const paramsEl = container.querySelector<HTMLElement>('[data-params]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    titleEl.textContent = props.viewSchema?.title ?? props.viewId;
    paramsEl.textContent = JSON.stringify(props.params ?? {}, null, 2);
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default EntityDetailPanel;

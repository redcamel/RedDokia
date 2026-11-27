var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel mount handler for \`entity-template\` reading \`params.entityName\` and \`params.hp\`.
 * [KO] \`params.entityName\`과 \`params.hp\`를 표시하는 \`entity-template\` 순수 DOM 마운트 핸들러입니다.
 */
const EntityDetailPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3><span data-title></span> (<code data-id></code>)</h3>
      <ul>
        <li><code>params.entityName</code>: <strong data-name></strong></li>
        <li><code>params.hp</code>: <strong data-hp></strong></li>
      </ul>
      <pre data-params></pre>
      <button type="button" data-dirty></button>
    </div>
  \`;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const idEl = container.querySelector<HTMLElement>('[data-id]')!;
  const nameEl = container.querySelector<HTMLElement>('[data-name]')!;
  const hpEl = container.querySelector<HTMLElement>('[data-hp]')!;
  const paramsEl = container.querySelector<HTMLElement>('[data-params]')!;
  const dirtyBtn = container.querySelector<HTMLButtonElement>('[data-dirty]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    idEl.textContent = props.viewId;
    nameEl.textContent = String(props.params?.entityName ?? 'UnknownEntity');
    hpEl.textContent = String(props.params?.hp ?? 100);
    paramsEl.textContent = JSON.stringify(props.params ?? {}, null, 2);
    dirtyBtn.textContent = \`Dirty: \${props.viewSpec?.dirty ? 'ON' : 'OFF'}\`;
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
`;export{e as default};
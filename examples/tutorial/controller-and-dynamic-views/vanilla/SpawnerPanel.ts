import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM spawner panel opening parameterized tabs via `controller.openView(id, { templateId, params })`.
 * [KO] `controller.openView(id, { templateId, params })`로 파라미터화된 동적 탭을 여는 순수 DOM 스포너 패널입니다.
 */
const SpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;
  let seq = 2;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Spawner</h3>
      <ul>
        <li>Clone <code>entity-template</code> with custom <code>params</code> via <code>openView()</code></li>
        <li>Active runtime views: <strong data-count>0</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-dragon>+ Open "Dragon Boss" (HP 950)</button>
        <button type="button" data-spawn></button>
        <button type="button" data-focus-right>Focus Right →</button>
        <button type="button" data-max-center>Maximize Contents</button>
      </div>
    </div>
  `;

  const dragonBtn = container.querySelector<HTMLButtonElement>('[data-dragon]')!;
  const spawnBtn = container.querySelector<HTMLButtonElement>('[data-spawn]')!;
  const focusRightBtn = container.querySelector<HTMLButtonElement>('[data-focus-right]')!;
  const maxCenterBtn = container.querySelector<HTMLButtonElement>('[data-max-center]')!;
  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    spawnBtn.textContent = `+ Spawn Entity Detail #${seq} (params)`;
    countEl.textContent = String(Object.keys(props.layoutState.runtimeViews ?? {}).length);
  };

  syncDom(initialProps);

  dragonBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      renamable: true,
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  });

  spawnBtn.addEventListener('click', () => {
    const n = seq++;
    currentProps.controller.openView(`entity-custom-${n}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
    syncDom(currentProps);
  });

  focusRightBtn.addEventListener('click', () => {
    currentProps.controller.focusAdjacentGroup('right');
  });

  maxCenterBtn.addEventListener('click', () => {
    currentProps.controller.toggleMaximizeGroup('contents');
  });

  return {
    update: syncDom,
  };
};

export default SpawnerPanel;

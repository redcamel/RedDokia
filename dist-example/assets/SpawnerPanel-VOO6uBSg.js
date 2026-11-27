var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM spawner panel demonstrating fixed-ID open/focus and parameterized dynamic tabs via \`controller.openView()\`.
 * [KO] 고정 ID 탭 재포커스/열기와 파라미터화된 동적 탭 생성(\`controller.openView()\`)을 시연하는 순수 DOM 스포너 패널입니다.
 */
const SpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;
  let nextEntityIndex = 2;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Spawner</h3>
      <ul>
        <li>Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab instead of duplicating it</li>
        <li>Dynamic clone: spawn unique views from <code>entity-template</code> with custom <code>params</code></li>
        <li>Active runtime views: <strong data-count>0</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-player>Open / Focus PlayerRig</button>
        <button type="button" data-dragon>Open / Focus Dragon Boss</button>
        <button type="button" data-spawn></button>
        <button type="button" data-max-center>Maximize Contents</button>
      </div>
    </div>
  \`;

  const playerBtn = container.querySelector<HTMLButtonElement>('[data-player]')!;
  const dragonBtn = container.querySelector<HTMLButtonElement>('[data-dragon]')!;
  const spawnBtn = container.querySelector<HTMLButtonElement>('[data-spawn]')!;
  const maxCenterBtn = container.querySelector<HTMLButtonElement>('[data-max-center]')!;
  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    spawnBtn.textContent = \`+ Spawn Entity Detail #\${nextEntityIndex}\`;
    countEl.textContent = String(Object.keys(props.layoutState.runtimeViews ?? {}).length);
  };

  syncDom(initialProps);

  playerBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-template', {
      targetGroupId: 'contents',
    });
  });

  dragonBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  });

  spawnBtn.addEventListener('click', () => {
    const entityIndex = nextEntityIndex++;
    currentProps.controller.openView(\`entity-custom-\${entityIndex}\`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: \`Entity Detail #\${entityIndex}\`,
      params: {
        entityName: \`ScoutDrone_\${entityIndex}\`,
        hp: 80 + entityIndex * 25,
      },
    });
    syncDom(currentProps);
  });

  maxCenterBtn.addEventListener('click', () => {
    currentProps.controller.toggleMaximizeGroup('contents');
  });

  return {
    update: syncDom,
  };
};

export default SpawnerPanel;
`;export{e as default};
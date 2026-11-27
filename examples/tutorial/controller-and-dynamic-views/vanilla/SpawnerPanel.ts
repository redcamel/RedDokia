import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM spawner sidebar comparing fixed-ID focus (`entity-dragon`) vs. unique dynamic tab cloning (`openView` + `templateId`).
 * [KO] 고정 ID 재포커스(`entity-dragon`)와 고유 ID 동적 탭 복제(`openView` + `templateId`)를 비교하는 순수 DOM 스포너 패널입니다.
 */
const SpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;
  let nextEntityIndex = 2;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Spawner</h3>
      <ul>
        <li>Fixed ID: click <code>Dragon Boss</code> again to focus the existing tab</li>
        <li>Dynamic clone: spawn unique views from <code>entity-template</code> with custom <code>params</code></li>
        <li>Active runtime views: <strong data-count>0</strong></li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-dragon>Open / Focus Dragon Boss</button>
        <button type="button" data-spawn>+ Spawn Entity Tab</button>
      </div>
    </div>
  `;

  const dragonBtn = container.querySelector<HTMLButtonElement>('[data-dragon]')!;
  const spawnBtn = container.querySelector<HTMLButtonElement>('[data-spawn]')!;
  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    countEl.textContent = String(Object.keys(props.layoutState.runtimeViews ?? {}).length);
  };

  syncDom(initialProps);

  // [EN] Same `viewId` focuses the existing tab instead of duplicating it
  // [KO] 동일한 `viewId`를 전달하면 중복 생성 대신 기존 탭으로 포커스합니다.
  dragonBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: 'Dragon Boss',
      badge: 'BOSS',
      params: { entityName: 'DragonBoss', hp: 950 },
    });
  });

  // [EN] Unique `viewId` clones `entity-template` with fresh `params`
  // [KO] 고유한 `viewId`로 `entity-template`을 매번 새 `params`와 함께 복제합니다.
  spawnBtn.addEventListener('click', () => {
    const entityIndex = nextEntityIndex++;
    currentProps.controller.openView(`entity-custom-${entityIndex}`, {
      templateId: 'entity-template',
      targetGroupId: 'contents',
      title: `Entity Detail #${entityIndex}`,
      params: {
        entityName: `ScoutDrone_${entityIndex}`,
        hp: 80 + entityIndex * 25,
      },
    });
    syncDom(currentProps);
  });

  return {
    update: syncDom,
  };
};

export default SpawnerPanel;

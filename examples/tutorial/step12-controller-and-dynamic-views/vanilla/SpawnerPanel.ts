import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../panelStyles.css';

/**
 * [EN] Pure DOM spawner panel opening parameterized tabs via `controller.openView(id, { templateId, params })`.
 * [KO] `controller.openView(id, { templateId, params })`로 파라미터화된 동적 탭을 여는 순수 DOM 스포너 패널입니다.
 */
const SpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;
  let seq = 2;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 12 · Controller &amp; Dynamic Views</div>
      <div class="rd-panel-body">
        Clone <code class="rd-panel-inline-code">entity-template</code> with custom
        <code class="rd-panel-inline-code">params</code> or drive group focus:
      </div>
      <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-dragon>
        + Open "Dragon Boss" (HP 950)
      </button>
      <button type="button" class="rd-panel-btn" data-spawn></button>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn" data-focus-right>Focus Right →</button>
        <button type="button" class="rd-panel-btn" data-max-center>Maximize Center</button>
      </div>
      <div class="rd-panel-mono-card">
        runtimeViews: <strong data-count>0</strong>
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
    spawnBtn.textContent = `+ Spawn Entity #${seq} (params)`;
    countEl.textContent = String(Object.keys(props.layoutState.runtimeViews ?? {}).length);
  };

  syncDom(initialProps);

  dragonBtn.addEventListener('click', () => {
    currentProps.controller.openView('entity-dragon', {
      templateId: 'entity-template',
      targetGroupId: 'center',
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
      targetGroupId: 'center',
      title: `Entity #${n}`,
      renamable: true,
      params: { entityName: `ScoutDrone_${n}`, hp: 80 + n * 25 },
    });
    syncDom(currentProps);
  });

  focusRightBtn.addEventListener('click', () => {
    currentProps.controller.focusAdjacentGroup('right');
  });

  maxCenterBtn.addEventListener('click', () => {
    currentProps.controller.toggleMaximizeGroup('center');
  });

  return {
    update: syncDom,
  };
};

export default SpawnerPanel;

import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const LEFT_BTN_PRIMARY_CSS =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-accent);color:var(--rd-text-on-accent, #ffffff);border:1px solid var(--rd-accent);text-align:left;font-variant-numeric:tabular-nums;';

const LEFT_BTN_SECONDARY_CSS =
  'min-height:34px;padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;cursor:pointer;background:var(--rd-group-header-bg);color:var(--rd-text-main);border:1px solid var(--rd-border);text-align:left;font-variant-numeric:tabular-nums;';

/**
 * [EN] Pure DOM panel mount handler for the Dynamic View Spawner sidebar.
 * [KO] 동적 뷰 인스턴스를 생성하는 스포너 사이드바용 순수 DOM 마운트 핸들러입니다.
 */
const DynSpawnerPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;
  let seq = 1;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 21 · Dynamic Views</div>
      <div class="rd-panel-body">
        Spawn parameterized tabs from <code class="rd-panel-inline-code">templateId</code> or register runtime view schemas.
      </div>
      <button type="button" style="${LEFT_BTN_PRIMARY_CSS}" data-spawn></button>
      <button type="button" style="${LEFT_BTN_SECONDARY_CSS}" data-register></button>
      <div class="rd-panel-mono-card">
        runtimeViews: <strong data-count>0</strong>
      </div>
    </div>
  `;

  const spawnBtn = container.querySelector<HTMLButtonElement>('[data-spawn]')!;
  const regBtn = container.querySelector<HTMLButtonElement>('[data-register]')!;
  const countEl = container.querySelector<HTMLElement>('[data-count]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    spawnBtn.textContent = `+ openView(dyn-inst-${seq}, templateId)`;
    regBtn.textContent = `+ registerView(dyn-reg-${seq})`;
    countEl.textContent = String(
      Object.keys(props.layoutState.runtimeViews ?? {}).length
    );
  };

  syncDom(initialProps);

  // [EN] Spawn a template instance with custom `params`
  // [KO] 커스텀 `params`를 주입하여 템플릿 기반 탭 인스턴스 오픈
  spawnBtn.addEventListener('click', () => {
    const n = seq;
    seq = n + 1;
    currentProps.controller.openView(`dyn-inst-${n}`, {
      templateId: 'dyn-template',
      title: `Inspector #${n}`,
      badge: `P${n}`,
      renamable: true,
      targetGroupId: 'dyn-stage',
      params: { instanceId: n, mode: 'templateId', lod: n % 4 },
    });
    syncDom(currentProps);
  });

  // [EN] Dynamically register a new view schema and open it
  // [KO] 런타임에 새 뷰 스키마를 등록하고 즉시 오픈
  regBtn.addEventListener('click', () => {
    const n = seq;
    seq = n + 1;
    currentProps.controller.registerView(
      {
        id: `dyn-reg-${n}`,
        templateId: 'dyn-template',
        title: `Registered #${n}`,
        badge: 'REG',
        renamable: true,
        params: { instanceId: n, mode: 'registerView', sampleRate: 60 * n },
      },
      { open: true, targetGroupId: 'dyn-stage' }
    );
    syncDom(currentProps);
  });

  return {
    update: syncDom,
  };
};

export default DynSpawnerPanel;

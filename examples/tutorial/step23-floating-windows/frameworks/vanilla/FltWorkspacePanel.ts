import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const STACK_CARD_CSS =
  'padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);display:flex;flex-direction:column;gap:10px;';

const MONO_READOUT_CSS =
  'font-size:13px;line-height:1.6;font-family:var(--rd-font-mono);font-variant-numeric:tabular-nums;color:var(--rd-text-main);';

/**
 * [EN] Pure DOM panel mount handler for the Floating Control Deck (`flt-workspace`).
 * [KO] 플로팅 컨트롤 데크(`flt-workspace`)를 위한 순수 DOM 마운트 핸들러입니다.
 */
const FltWorkspacePanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-title rd-panel-title--teal">Step 23 · Floating Windows</div>
      <div class="rd-panel-row">
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" data-float-view>
          floatView('flt-inspector-a')
        </button>
        <button type="button" class="rd-panel-btn" data-float-group>
          floatGroup('flt-tool-dock')
        </button>
      </div>
      <div data-floating-list style="display:flex;flex-direction:column;gap:10px;"></div>
    </div>
  `;

  const listEl = container.querySelector<HTMLElement>('[data-floating-list]')!;

  container
    .querySelector('[data-float-view]')!
    .addEventListener('click', () => {
      currentProps.controller.floatView('flt-inspector-a', {
        left: 60,
        top: 50,
        width: 320,
        height: 220,
      });
    });

  container
    .querySelector('[data-float-group]')!
    .addEventListener('click', () => {
      currentProps.controller.floatGroup('flt-tool-dock', {
        left: 90,
        top: 70,
        width: 360,
        height: 240,
      });
    });

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const floatingGroups = props.layoutState.floatingGroups ?? [];
    listEl.innerHTML = '';

    if (floatingGroups.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'rd-panel-body';
      empty.textContent =
        'No active floating windows. Click a button above or hold Alt while dragging a tab!';
      listEl.appendChild(empty);
      return;
    }

    for (const fg of floatingGroups) {
      const card = document.createElement('div');
      card.setAttribute('style', STACK_CARD_CSS);

      const readout = document.createElement('div');
      readout.setAttribute('style', MONO_READOUT_CSS);
      readout.textContent = `${fg.id} · views: [${fg.views.join(', ')}] · ${Math.round(fg.width)}×${Math.round(fg.height)} px`;
      card.appendChild(readout);

      const row = document.createElement('div');
      row.className = 'rd-panel-row';

      const collapseBtn = document.createElement('button');
      collapseBtn.type = 'button';
      collapseBtn.className = 'rd-panel-btn';
      collapseBtn.textContent = fg.collapsed ? 'Expand' : 'Roll-up';
      collapseBtn.addEventListener('click', () =>
        currentProps.controller.toggleFloatingCollapse(fg.id)
      );

      const maxBtn = document.createElement('button');
      maxBtn.type = 'button';
      maxBtn.className = 'rd-panel-btn';
      maxBtn.textContent = fg.maximized ? 'Restore' : 'Maximize';
      maxBtn.addEventListener('click', () =>
        currentProps.controller.toggleFloatingMaximize(fg.id)
      );

      const redockBtn = document.createElement('button');
      redockBtn.type = 'button';
      redockBtn.className = 'rd-panel-btn';
      redockBtn.textContent = 'Redock to Grid';
      redockBtn.addEventListener('click', () =>
        currentProps.controller.redockFloatingGroup(fg.id)
      );

      row.appendChild(collapseBtn);
      row.appendChild(maxBtn);
      row.appendChild(redockBtn);
      card.appendChild(row);
      listEl.appendChild(card);
    }
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default FltWorkspacePanel;

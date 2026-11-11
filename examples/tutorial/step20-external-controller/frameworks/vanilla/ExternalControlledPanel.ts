import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

const PILL_ACTIVE_CSS =
  'display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;font-family:var(--rd-font-mono);background:var(--rd-group-header-bg);border:1px solid var(--rd-accent);color:var(--rd-accent);';

const PILL_IDLE_CSS =
  'display:inline-flex;align-items:center;min-height:26px;box-sizing:border-box;padding:4px 10px;border-radius:999px;font-size:12px;font-weight:600;font-family:var(--rd-font-mono);background:var(--rd-group-header-bg);border:1px solid var(--rd-border);color:var(--rd-text-muted);';

const READOUT_CARD_CSS =
  'padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;font-variant-numeric:tabular-nums;color:var(--rd-text-muted);display:flex;flex-direction:column;gap:4px;';

/**
 * [EN] Pure DOM panel mount handler for the External Controller panel.
 * [KO] 외부 컨트롤러 제어 상태를 표시하는 순수 DOM 마운트 핸들러입니다.
 */
const ExternalControlledPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <div class="rd-panel-row-between">
        <span class="rd-panel-title" data-title></span>
        <span data-pill></span>
      </div>

      <div style="${READOUT_CARD_CSS}">
        <div>groupId: <span style="color:var(--rd-text-main)" data-group></span></div>
        <div>viewport: <span style="color:var(--rd-text-main)" data-viewport></span></div>
        <div>zenMode: <span style="color:var(--rd-accent-teal);font-weight:600" data-zen></span></div>
      </div>

      <div class="rd-panel-body">
        Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
      </div>
    </div>
  `;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const pillEl = container.querySelector<HTMLElement>('[data-pill]')!;
  const groupEl = container.querySelector<HTMLElement>('[data-group]')!;
  const viewportEl = container.querySelector<HTMLElement>('[data-viewport]')!;
  const zenEl = container.querySelector<HTMLElement>('[data-zen]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    const isFocusedGroup =
      props.groupId !== null &&
      props.layoutState.activeGroupId === props.groupId;
    const isZenMaximized =
      props.groupId !== null &&
      props.layoutState.maximizedGroupId === props.groupId;

    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
    pillEl.setAttribute(
      'style',
      isFocusedGroup ? PILL_ACTIVE_CSS : PILL_IDLE_CSS
    );
    pillEl.textContent = isFocusedGroup ? 'ACTIVE GROUP' : 'IDLE GROUP';
    groupEl.textContent = props.groupId ?? 'floating';
    viewportEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)} px`;
    zenEl.textContent = isZenMaximized ? 'MAXIMIZED' : 'SPLIT GRID';
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default ExternalControlledPanel;

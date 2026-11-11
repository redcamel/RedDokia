import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for Inspector B (`flt-inspector-b`) displaying live viewport dimensions.
 * [KO] 도킹 및 플로팅 상태에서 실시간 뷰포트 크기를 표시하는 Inspector B(`flt-inspector-b`)용 순수 DOM 마운트 핸들러입니다.
 */
const FltInspectorBPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Inspector B · Telemetry</strong>
      <div style="padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);font-family:var(--rd-font-mono);font-size:13px;line-height:1.65;font-variant-numeric:tabular-nums;color:var(--rd-text-muted);">
        Viewport: <strong style="color:var(--rd-text-main)" data-size></strong>
      </div>
    </div>
  `;

  const sizeEl = container.querySelector<HTMLElement>('[data-size]')!;
  const syncDom = (props: RedDokiaViewRenderProps) => {
    sizeEl.textContent = `${Math.round(props.width)} × ${Math.round(props.height)} px`;
  };

  syncDom(initialProps);

  return {
    update: syncDom,
  };
};

export default FltInspectorBPanel;

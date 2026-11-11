import type { RedDokiaViewMountHandler } from 'reddokia';
import '../../../panelStyles.css';

/**
 * [EN] Pure DOM panel mount handler for Inspector A (`flt-inspector-a`) with a live Exposure range slider.
 * [KO] 플로팅 분리 시에도 Exposure 슬라이더 값을 유지하는 Inspector A(`flt-inspector-a`)용 순수 DOM 마운트 핸들러입니다.
 */
const FltInspectorAPanel: RedDokiaViewMountHandler = (container) => {
  container.innerHTML = `
    <div class="rd-panel-root">
      <strong class="rd-panel-subheading">Inspector A · PostFX</strong>
      <label style="padding:14px 16px;border-radius:10px;background:var(--rd-panel-bg);border:1px solid var(--rd-border);display:flex;flex-direction:column;gap:10px;color:var(--rd-text-muted);cursor:pointer;">
        <span class="rd-panel-row-between">
          <span>Exposure</span>
          <strong style="font-size:13px;line-height:1.6;font-family:var(--rd-font-mono);font-variant-numeric:tabular-nums;color:var(--rd-text-main);" data-val>1.2</strong>
        </span>
        <input type="range" min="0" max="3" step="0.1" value="1.2" style="width:100%;cursor:pointer;" data-range />
      </label>
    </div>
  `;

  const valEl = container.querySelector<HTMLElement>('[data-val]')!;
  const rangeEl = container.querySelector<HTMLInputElement>('[data-range]')!;
  rangeEl.addEventListener('input', () => {
    valEl.textContent = Number(rangeEl.value).toFixed(1);
  });
};

export default FltInspectorAPanel;

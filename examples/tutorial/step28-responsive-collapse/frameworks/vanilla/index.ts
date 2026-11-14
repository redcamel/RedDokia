import { createRedDokia } from 'reddokia';
import { step28LayoutSchema } from '../../layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the simulator bar and workspace
// [KO] 뷰포트 시뮬레이터 바와 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const root = document.getElementById('app')!;
root.style.cssText =
  'width: 100%; height: 100%; display: flex; flex-direction: column; background: var(--rd-shell-bg);';

root.innerHTML = `
  <div style="min-height: 40px; display: flex; align-items: center; gap: 10px; padding: 6px 14px; background: var(--rd-group-header-bg); border-bottom: 1px solid var(--rd-border); color: var(--rd-text-main); font-size: 13px; flex-wrap: wrap;">
    <button type="button" data-sim="full" style="min-height: 30px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--rd-accent); background: var(--rd-accent); color: #fff; cursor: pointer; font-weight: 600;">Full 100%</button>
    <button type="button" data-sim="840" style="min-height: 30px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-main); cursor: pointer; font-weight: 600;">840px (&lt;920 Hide Right)</button>
    <button type="button" data-sim="620" style="min-height: 30px; padding: 5px 12px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-panel-bg); color: var(--rd-text-main); cursor: pointer; font-weight: 600;">620px (&lt;680 Hide Left+Right)</button>
    <input type="range" min="520" max="1200" value="1040" data-range style="width: 140px; cursor: pointer; accent-color: var(--rd-accent-teal);" />
    <span data-readout style="padding: 4px 10px; border-radius: 6px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 12.5px; font-weight: 600;">100%</span>
  </div>
  <div style="flex: 1; min-height: 0; overflow: auto; display: flex; justify-content: center;">
    <div id="stage-host" style="width: 100%; max-width: 100%; height: 100%; display: flex;"></div>
  </div>
`;

const stageHost = root.querySelector<HTMLElement>('#stage-host')!;
const readoutEl = root.querySelector<HTMLElement>('[data-readout]')!;
const rangeEl = root.querySelector<HTMLInputElement>('[data-range]')!;

function applySimWidth(widthPx: number | null) {
  stageHost.style.width = widthPx === null ? '100%' : `${widthPx}px`;
  readoutEl.textContent = widthPx === null ? '100%' : `${widthPx}px`;
  if (widthPx !== null) rangeEl.value = String(widthPx);
}

root.querySelector('[data-sim="full"]')!.addEventListener('click', () => applySimWidth(null));
root.querySelector('[data-sim="840"]')!.addEventListener('click', () => applySimWidth(840));
root.querySelector('[data-sim="620"]')!.addEventListener('click', () => applySimWidth(620));
rangeEl.addEventListener('input', () => applySimWidth(Number(rangeEl.value)));

/**
 * [EN] Mounts the Step 28 Responsive Auto-Collapse workspace directly into `stageHost`.
 * [KO] `responsiveCollapse` 옵션을 활성화하여 Step 28 반응형 자동 접힘 워크스페이스를 `stageHost`에 마운트합니다.
 */
export const instance = createRedDokia(stageHost, {
  views: step28ViewsSchema,
  defaultLayout: step28LayoutSchema,
  responsiveCollapse: true,
  showTopBar: false,
  showStatusBar: false,
});

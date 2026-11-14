import { createRedDokia } from 'reddokia';
import { step04LayoutSchema } from '../../layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

// [EN] Target DOM element to host the simulator bar and workspace
// [KO] 시뮬레이터 바와 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;
container.innerHTML = `
  <div style="width: 100%; height: 100%; display: flex; flex-direction: column;">
    <div style="min-height: 40px; padding: 6px 14px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px;">
      <span>Container Width Simulator: <strong data-width-label>100%</strong> (Left Fixed stays 220px)</span>
      <div style="display: flex; gap: 6px;">
        <button type="button" data-width="100%">100%</button>
        <button type="button" data-width="860px">860px</button>
        <button type="button" data-width="720px">720px</button>
      </div>
    </div>
    <div id="dock-stage" style="flex: 1; min-height: 0; width: 100%; max-width: 100%; margin: 0 auto;"></div>
  </div>
`;

const stageEl = container.querySelector<HTMLElement>('#dock-stage')!;
const labelEl = container.querySelector<HTMLElement>('[data-width-label]')!;
container.querySelectorAll<HTMLButtonElement>('[data-width]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const w = btn.dataset.width!;
    stageEl.style.width = w;
    labelEl.textContent = w;
  });
});

/**
 * [EN] Mounts the constrained 3-column workspace (`minSize`, `maxSize`, `fixed`, `snap`) into `stageEl`.
 * [KO] 크기 제약(`minSize`/`maxSize`), 고정 픽셀(`fixed`), 자동 스냅(`snap`) 워크스페이스를 `stageEl`에 마운트합니다.
 */
export const instance = createRedDokia(stageEl, {
  views: step04ViewsSchema,
  defaultLayout: step04LayoutSchema,
  showTopBar: false,
  showStatusBar: false,
});

import { createRedDokia } from 'reddokia';
import { step09LayoutSchema } from '../../layoutSchema';
import { step09ViewsSchema } from './viewsSchema';
import '../../../panelStyles.css';

// [EN] Target DOM element to host the workspace
// [KO] 워크스페이스를 마운트할 대상 DOM 컨테이너 엘리먼트
const container = document.getElementById('app')!;

/**
 * [EN] Mounts the full workbench shell with TopBar, StatusBar, and custom right slots directly into `container`.
 * [KO] 내장 TopBar·StatusBar 및 우측 커스텀 액션 슬롯(`renderTopBarRight`, `renderStatusBarRight`)을 갖춘 풀 워크벤치 쉘을 `container`에 직접 마운트합니다.
 */
export const instance = createRedDokia(container, {
  views: step09ViewsSchema,
  defaultLayout: step09LayoutSchema,
  showTopBar: true,
  showStatusBar: true,
  title: 'RedDokia Cloud Studio',
  logoText: 'CS',
  renderTopBarRight: (slotEl, controller) => {
    let deploys = 1;
    slotEl.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px;">
        <button type="button" class="rd-panel-btn" style="min-height: 30px; padding: 5px 12px;" data-zen>Zen</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" style="min-height: 30px; padding: 5px 12px;" data-deploy>Deploy #1</button>
      </div>
    `;
    const deployBtn = slotEl.querySelector('[data-deploy]')!;
    slotEl.querySelector('[data-zen]')!.addEventListener('click', () => {
      controller.toggleMaximizeGroup('chrome-center');
    });
    deployBtn.addEventListener('click', () => {
      deploys += 1;
      deployBtn.textContent = `Deploy #${deploys}`;
    });
  },
  renderStatusBarRight: (slotEl) => {
    slotEl.innerHTML = `<span class="rd-panel-badge rd-panel-badge--teal" style="min-height: 22px; padding: 2px 10px;">FPS: 120 · Branch: main</span>`;
  },
});

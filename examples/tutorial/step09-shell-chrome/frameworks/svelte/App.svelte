<script lang="ts">
  /**
   * [EN] Mounts the full workbench shell with TopBar, StatusBar, and custom right slots in Svelte 5.
   * [KO] Svelte 5 환경에서 내장 TopBar·StatusBar 및 우측 커스텀 액션 슬롯을 갖춘 풀 워크벤치 쉘을 렌더링합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step09LayoutSchema } from './layoutSchema';
  import { step09ViewsSchema } from './viewsSchema';
  import '../../../panelStyles.css';

  // [EN] Custom actions mounted into the right side of the TopBar
  // [KO] 상단 TopBar 우측 끝에 마운트되는 커스텀 액션 버튼
  const mountTopBarRight = (
    container: HTMLElement,
    controller: RedDokiaController
  ) => {
    let deploys = 1;
    container.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px;">
        <button type="button" class="rd-panel-btn" style="min-height: 30px; padding: 5px 12px;" data-zen>Zen</button>
        <button type="button" class="rd-panel-btn rd-panel-btn--primary" style="min-height: 30px; padding: 5px 12px;" data-deploy>Deploy #1</button>
      </div>
    `;
    const deployBtn = container.querySelector('[data-deploy]')!;
    container.querySelector('[data-zen]')!.addEventListener('click', () => {
      controller.toggleMaximizeGroup('chrome-center');
    });
    deployBtn.addEventListener('click', () => {
      deploys += 1;
      deployBtn.textContent = `Deploy #${deploys}`;
    });
  };

  // [EN] Custom status indicator mounted into the right side of the StatusBar
  // [KO] 하단 StatusBar 우측 끝에 마운트되는 커스텀 상태 배지
  const mountStatusBarRight = (container: HTMLElement) => {
    container.innerHTML = `<span class="rd-panel-badge rd-panel-badge--teal" style="min-height: 22px; padding: 2px 10px;">FPS: 120 · Branch: main</span>`;
  };
</script>

<RedDokia
  views={step09ViewsSchema}
  defaultLayout={step09LayoutSchema}
  showTopBar={true}
  showStatusBar={true}
  title="RedDokia Cloud Studio"
  logoText="CS"
  mountTopBarRight={mountTopBarRight}
  mountStatusBarRight={mountStatusBarRight}
/>

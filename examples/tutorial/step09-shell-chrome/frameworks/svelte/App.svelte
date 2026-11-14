<script lang="ts">
  /**
   * [EN] Mounts the full workbench shell with TopBar, StatusBar, and custom `topBarRight` / `statusBarRight` snippets in Svelte 5.
   * [KO] Svelte 5 환경에서 내장 TopBar·StatusBar 및 우측 커스텀 액션 스니펫을 갖춘 풀 워크벤치 쉘을 렌더링합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step09LayoutSchema } from './layoutSchema';
  import { step09ViewsSchema } from './viewsSchema';
  import '../../../panelStyles.css';

  let deploys = $state(1);
</script>

<!--
  [EN] Custom actions snippet rendered on the right side of the TopBar
  [KO] 상단 TopBar 우측 끝에 렌더링되는 커스텀 액션 버튼 스니펫
-->
{#snippet topBarRight({ controller }: { controller: RedDokiaController })}
  <div style="display: flex; align-items: center; gap: 8px; margin-right: 6px">
    <button
      type="button"
      class="rd-panel-btn"
      style="min-height: 30px; padding: 5px 12px"
      onclick={() => controller.toggleMaximizeGroup('chrome-center')}
    >
      Zen
    </button>
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--primary"
      style="min-height: 30px; padding: 5px 12px"
      onclick={() => (deploys += 1)}
    >
      Deploy #{deploys}
    </button>
  </div>
{/snippet}

<!--
  [EN] Custom status indicator snippet rendered on the right side of the StatusBar
  [KO] 하단 StatusBar 우측 끝에 렌더링되는 커스텀 상태 배지 스니펫
-->
{#snippet statusBarRight()}
  <span
    class="rd-panel-badge rd-panel-badge--teal"
    style="min-height: 22px; padding: 2px 10px"
  >
    FPS: 120 · Branch: main
  </span>
{/snippet}

<RedDokia
  views={step09ViewsSchema}
  defaultLayout={step09LayoutSchema}
  showTopBar={true}
  showStatusBar={true}
  title="RedDokia Cloud Studio"
  logoText="CS"
  renderTopBarRight={topBarRight}
  renderStatusBarRight={statusBarRight}
/>

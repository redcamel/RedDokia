<script lang="ts">
  /**
   * [EN] Mounts the workbench shell with TopBar, StatusBar, and custom `topBarRight` / `statusBarRight` snippets in Svelte 5.
   * [KO] Svelte 5 환경에서 내장 TopBar·StatusBar 및 우측 커스텀 액션 스니펫을 갖춘 워크벤치 쉘을 렌더링합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step06LayoutSchema } from '../layoutSchema';
  import { step06ViewsSchema } from './viewsSchema';

  let deploys = $state(1);
</script>

{#snippet topBarRight({ controller }: { controller: RedDokiaController })}
  <div style="display: flex; align-items: center; gap: 8px">
    <button
      type="button"
      onclick={() => controller.toggleMaximizeGroup('center')}
    >
      Zen
    </button>
    <button type="button" onclick={() => (deploys += 1)}>
      Deploy #{deploys}
    </button>
  </div>
{/snippet}

{#snippet statusBarRight()}
  <span>FPS: 120 · Branch: main</span>
{/snippet}

<RedDokia
  views={step06ViewsSchema}
  layout={step06LayoutSchema}
  showTopBar={true}
  showStatusBar={true}
  title="RedDokia Studio"
  logoText="RD"
  renderTopBarRight={topBarRight}
  renderStatusBarRight={statusBarRight}
/>

<script lang="ts">
  /**
   * [EN] Mounts the workbench shell with TopBar (`renderTopBarRight` theme switcher) and StatusBar (`renderStatusBarRight` current theme label) in Svelte 5.
   * [KO] Svelte 5 환경에서 상단바 우측(`renderTopBarRight`)에 테마 변경 버튼을, 하단 상태바 우측(`renderStatusBarRight`)에 현재 테마 텍스트를 표시합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

{#snippet topBarRight({ controller }: { controller: RedDokiaController })}
  {@const nextTheme =
    controller.getLayoutState().themeId === 'dark' ? 'light' : 'dark'}
  <button type="button" onclick={() => controller.setTheme(nextTheme)}>
    Switch to {nextTheme === 'light' ? 'Light' : 'Dark'} Theme
  </button>
{/snippet}

{#snippet statusBarRight({ controller }: { controller: RedDokiaController })}
  <span>Theme: {controller.getLayoutState().themeId}</span>
{/snippet}

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  showTopBar={true}
  showStatusBar={true}
  title="RedDokia Studio"
  logoText="RD"
  renderTopBarRight={topBarRight}
  renderStatusBarRight={statusBarRight}
/>

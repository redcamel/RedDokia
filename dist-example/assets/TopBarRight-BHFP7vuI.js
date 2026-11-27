var e=`<script lang="ts">
  import type { RedDokiaSlotRenderProps } from 'reddokia';

  let { controller, layoutState }: RedDokiaSlotRenderProps = $props();
  let nextTheme = $derived(layoutState.themeId === 'dark' ? 'light' : 'dark');
<\/script>

<!--
  [EN] Custom TopBar right-side component (\`topBar.renderRight\`) toggling between dark and light themes.
  [KO] 상단바 우측 슬롯(\`topBar.renderRight\`)에서 다크/라이트 테마를 전환하는 Svelte 컴포넌트입니다.
-->
<button type="button" onclick={() => controller.setTheme(nextTheme)}>
  Switch to {nextTheme === 'light' ? 'Light' : 'Dark'} Theme
</button>
`;export{e as default};
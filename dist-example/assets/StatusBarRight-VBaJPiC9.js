var e=`<script lang="ts">
  import type { RedDokiaSlotRenderProps } from 'reddokia';

  let { layoutState }: RedDokiaSlotRenderProps = $props();
<\/script>

<!--
  [EN] Custom StatusBar right-side component (\`statusBar.renderRight\`) displaying the active theme ID.
  [KO] 하단 상태바 우측 슬롯(\`statusBar.renderRight\`)에 현재 활성 테마를 표시하는 Svelte 컴포넌트입니다.
-->
<span>Theme: {layoutState.themeId}</span>
`;export{e as default};
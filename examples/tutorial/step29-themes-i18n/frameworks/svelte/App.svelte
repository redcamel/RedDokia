<script lang="ts">
  /**
   * [EN] Mounts the Step 29 CSS-First Themes & Runtime i18n workspace in Svelte 5.
   * [KO] Svelte 5 환경에서 Step 29 CSS 변수 기반 테마 및 런타임 다국어(i18n) 워크스페이스를 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step29LayoutSchema } from '../../layoutSchema';
  import { step29ViewsSchema } from './viewsSchema';
</script>

<!--
  [EN] CSS-first theming and runtime locale switching with TopBar and StatusBar enabled
  [KO] 상단 바와 상태 표시줄을 포함한 CSS 변수 테마 및 런타임 다국어 전환 워크스페이스
-->
<RedDokia
  views={step29ViewsSchema}
  defaultLayout={step29LayoutSchema}
  showTopBar={true}
  showStatusBar={true}
/>

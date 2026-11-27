<!--
  [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
  [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
-->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  themeTokens={{ accent: '#6366f1', islandRadius: '10px' }}
/>

var e=`<script lang="ts">
  /**
   * [EN] Demonstrates tear-off floating windows (\`floatView\` / \`Alt + Drag\`) and zero-unmount state preservation in Svelte 5.
   * [KO] Svelte 5에서 플로팅 창 분리(\`floatView\` / \`Alt + 드래그\`)와 Zero-Unmount 컴포넌트 상태 보존을 시연합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
/>
`;export{e as default};
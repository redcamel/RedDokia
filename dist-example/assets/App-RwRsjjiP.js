var e=`<script lang="ts">
  /**
   * [EN] Mounts the workbench shell configured via \`layoutSchema\` (\`topBar\` & \`statusBar\`) in Svelte 5.
   * [KO] Svelte 5 환경에서 \`layoutSchema\`에 선언된 \`topBar\` 및 \`statusBar\` 구성을 렌더링합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
/>
`;export{e as default};
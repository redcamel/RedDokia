var e=`<script lang="ts">
  /**
   * [EN] Mounts a 2-pane split workspace in Svelte 5 by passing \`views\` and \`layout\`.
   * [KO] Svelte 5에서 \`views\`(패널 목록)와 \`layout\`(초기 배치)만 전달하여 2단 분할 워크스페이스를 띄웁니다.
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
var e=`<script lang="ts">
  /**
   * [EN] Mounts an IDE workspace with peripheral EdgeBar tool sidebars (\`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`) in Svelte 5.
   * [KO] Svelte 5 환경에서 \`leftTopEdgeBar\`, \`leftBottomEdgeBar\`, \`rightTopEdgeBar\`, \`bottomLeftEdgeBar\`로 선언한 외곽 툴 윈도우 사이드바를 렌더링합니다.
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
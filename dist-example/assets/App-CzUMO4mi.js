var e=`<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  locale="ko"
  localeStrings={{ closeTabTooltip: '탭 닫기 (Custom)' }}
/>
`;export{e as default};
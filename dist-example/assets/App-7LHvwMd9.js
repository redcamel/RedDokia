var e=`<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  customTheme={{ accent: '#6366f1', islandRadius: '10px' }}
/>
`;export{e as default};
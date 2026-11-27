var e=`<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import GroupActions from './GroupActions.svelte';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  renderGroupActions={GroupActions}
/>
`;export{e as default};
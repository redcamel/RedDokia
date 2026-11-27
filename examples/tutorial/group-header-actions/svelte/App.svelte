<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import GlobalActions from './GlobalActions.svelte';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  groupActions={GlobalActions}
/>

<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia views={viewsSchema} layout={layoutSchema} />
</div>

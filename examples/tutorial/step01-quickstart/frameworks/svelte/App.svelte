<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { step01LayoutSchema } from './layoutSchema';
  import { step01ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step01ViewsSchema}
  defaultLayout={step01LayoutSchema}
  showTopBar={false}
  showStatusBar={false}
  showEdgeBars={false}
/>

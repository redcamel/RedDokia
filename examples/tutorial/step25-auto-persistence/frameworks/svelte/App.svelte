<script lang="ts">
  /**
   * [EN] Automatically saves and restores layout state in `localStorage` via `storageKey`.
   * [KO] `storageKey`만 지정하면 분할 비율과 열린 탭이 `localStorage`에 자동 저장·복원됩니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { step25LayoutSchema } from '../../layoutSchema';
  import { step25ViewsSchema } from './viewsSchema';
</script>

<RedDokia
  views={step25ViewsSchema}
  layout={step25LayoutSchema}
  storageKey="reddokia-tutorial-step25"
  storageVersion="v1"
/>

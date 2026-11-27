var e=`<script lang="ts">
  /**
   * [EN] Combines \`storageKey\` auto-save and \`exportLayoutJson()\` / \`importLayoutJson()\` in Svelte 5.
   * [KO] Svelte 5에서 \`storageKey\` 자동 영속화와 JSON 스냅샷 내보내기/불러오기를 시연합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
<\/script>

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  storageKey="reddokia-tutorial-persistence-v1"
/>
`;export{e as default};
<script lang="ts">
  /**
   * [EN] Mounts a workspace combining `renderEmptyContents` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) in Svelte 5.
   * [KO] Svelte 5 환경에서 `renderEmptyContents` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
   */
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from '../layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

{#snippet emptyContents()}
  <div style="padding: 24px; text-align: center">
    <h3>Contents Stage Stays Open</h3>
    <p>
      Unlike sidebars, <code>contents</code> remains open when all document
      tabs are closed and renders <code>renderEmptyContents</code>.
    </p>
  </div>
{/snippet}

<RedDokia
  views={viewsSchema}
  layout={layoutSchema}
  renderEmptyContents={emptyContents}
/>

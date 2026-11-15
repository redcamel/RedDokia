<script lang="ts">
  /**
   * [EN] Mounts a workspace combining `renderEmptyCenter` with a headerless locked kiosk pane (`showHeader: false`, `locked: true`) in Svelte 5.
   * [KO] Svelte 5 환경에서 `renderEmptyCenter` 빈 화면 커스터마이징과 헤더리스 잠금 영역(`showHeader: false`, `locked: true`)을 시연합니다.
   */
  import type { RedDokiaController } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step04LayoutSchema } from '../layoutSchema';
  import { step04ViewsSchema } from './viewsSchema';
</script>

{#snippet emptyCenter({ controller }: { controller: RedDokiaController })}
  <div style="padding: 24px; text-align: center">
    <h3>Center Stage Stays Open</h3>
    <p>
      Unlike sidebars, <code>center</code> remains open when all document
      tabs are closed and renders <code>renderEmptyCenter</code>.
    </p>
    <div style="display: flex; gap: 8px; justify-content: center">
      <button
        type="button"
        onclick={() => controller.openView('main-doc', 'center')}
      >
        Reopen MainScene.tsx
      </button>
      <button type="button" onclick={() => controller.resetLayout()}>
        Reset Layout
      </button>
    </div>
  </div>
{/snippet}

<RedDokia
  views={step04ViewsSchema}
  layout={step04LayoutSchema}
  renderEmptyCenter={emptyCenter}
/>

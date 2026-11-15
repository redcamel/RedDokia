<script lang="ts">
  /**
   * [EN] Mounts the Async Close Guard (`onBeforeCloseView`) workspace with a custom confirmation modal in Svelte 5.
   * [KO] Svelte 5 환경에서 커스텀 비동기 확인 모달이 연결된 탭 닫기 보호(`onBeforeCloseView`) 워크스페이스를 렌더링합니다.
   */
  import type { RedDokiaViewSchema } from 'reddokia';
  import { RedDokia } from 'reddokia/svelte';
  import { step10LayoutSchema } from '../layoutSchema';
  import { step10ViewsSchema } from './viewsSchema';

  interface PendingCloseRequest {
    viewId: string;
    title: string;
    resolve: (allow: boolean) => void;
  }

  let pending = $state<PendingCloseRequest | null>(null);

  async function handleBeforeClose(
    viewId: string,
    viewSpec?: RedDokiaViewSchema
  ) {
    if (!viewSpec?.dirty) return true;
    return new Promise<boolean>((resolve) => {
      pending = {
        viewId,
        title: viewSpec.title || viewId,
        resolve,
      };
    });
  }

  function resolveClose(allow: boolean) {
    pending?.resolve(allow);
    pending = null;
  }
</script>

<div style="width: 100%; height: 100%; position: relative; display: flex">
  <RedDokia
    views={step10ViewsSchema}
    layout={step10LayoutSchema}
    showTopBar={false}
    showStatusBar={false}
    showEdgeBars={false}
    onBeforeCloseView={handleBeforeClose}
  />

  {#if pending}
    <div
      style="
        position: absolute;
        inset: 0;
        z-index: 999;
        background: var(--rd-backdrop-bg, rgba(10, 14, 24, 0.58));
        display: flex;
        align-items: center;
        justify-content: center;
      "
    >
      <div
        style="
          max-width: 400px;
          padding: 20px;
          border-radius: 10px;
          background: var(--rd-panel-bg);
          border: 1px solid var(--rd-border);
          color: var(--rd-text-main);
          display: flex;
          flex-direction: column;
          gap: 14px;
        "
      >
        <strong>Unsaved Changes in &ldquo;{pending.title}&rdquo;</strong>
        <p style="margin: 0; color: var(--rd-text-muted); font-size: 14px">
          This tab has unsaved edits (<code>dirty: true</code>). Discard changes and close?
        </p>
        <div style="display: flex; justify-content: flex-end; gap: 10px">
          <button type="button" class="rd-panel-btn" onclick={() => resolveClose(false)}>
            Cancel (Keep Open)
          </button>
          <button type="button" class="rd-panel-btn rd-panel-btn--primary" onclick={() => resolveClose(true)}>
            Discard &amp; Close
          </button>
        </div>
      </div>
    </div>
  {/if}
</div>

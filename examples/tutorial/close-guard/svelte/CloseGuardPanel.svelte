<!--
  [EN] Guards tab closing with `onBeforeCloseView`: return `false` or `Promise<boolean>` to intercept dirty tabs.
  [KO] `onBeforeCloseView` 가드로 미저장(`dirty`) 탭 닫기를 가로채고 사용자 확인 후 닫기를 허용/취소합니다.
-->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { viewId, viewSchema, controller }: RedDokiaViewRenderProps = $props();
  const isDirty = $derived(Boolean(viewSchema?.dirty));
</script>

<div style="padding: 20px">
  <h3>{viewSchema?.title ?? viewId}</h3>
  <ul>
    <li>
      <code>dirty: {String(isDirty)}</code> —
      {isDirty ? 'Protected by async close modal' : 'Closes immediately'}
    </li>
    <li>
      <code>onBeforeCloseView</code> returns a <code>Promise&lt;boolean&gt;</code> before closing the tab
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => controller.updateView(viewId, { dirty: !isDirty })}
    >
      Toggle Dirty ({isDirty ? 'Mark Saved' : 'Mark Unsaved'})
    </button>
    <button
      type="button"
      onclick={() => controller.closeView(viewId)}
    >
      Attempt Close Tab
    </button>
    <button
      type="button"
      onclick={() => controller.resetLayout()}
    >
      Reopen All
    </button>
  </div>
</div>

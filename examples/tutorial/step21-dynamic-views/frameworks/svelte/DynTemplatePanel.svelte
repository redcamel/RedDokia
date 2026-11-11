<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `viewId`, `viewSpec`, `params`, and `controller` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `viewSpec`, `params`, `controller`를 주입받습니다
  let { viewId, viewSpec, params, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <div class="rd-panel-row">
      <strong class="rd-panel-subheading">{viewSpec?.title ?? viewId}</strong>
      <span class="rd-panel-badge">{viewId}</span>
    </div>
    <!--
      [EN] Toggle the unsaved (`dirty`) indicator on this specific tab instance
      [KO] 현재 탭 인스턴스의 미저장(`dirty`) 표시 상태 토글
    -->
    <button
      type="button"
      class="rd-panel-btn"
      onclick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
    >
      Toggle Dirty ({viewSpec?.dirty ? 'ON' : 'OFF'})
    </button>
  </div>
  <pre
    style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px; line-height: 1.65; font-variant-numeric: tabular-nums; margin: 0; overflow: auto;"
  >{JSON.stringify(params ?? {}, null, 2)}</pre>
</div>

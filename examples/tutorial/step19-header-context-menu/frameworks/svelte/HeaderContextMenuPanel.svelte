<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `viewId`, `viewSpec`, `groupId`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `viewSpec`, `groupId`, `controller`를 주입받습니다
  let { viewId, viewSpec, groupId, controller }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <span
      style="display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); color: var(--rd-accent-teal);"
    >
      {groupId ?? 'floating'}
    </span>
  </div>

  <div
    style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); margin: 0; font-size: 14px; line-height: 1.6; color: var(--rd-text-muted); font-variant-numeric: tabular-nums; display: flex; flex-direction: column; gap: 6px;"
  >
    <div>
      1. Click <strong style="color: var(--rd-text-main)">+ New Tab</strong> in any group header (<code class="rd-panel-inline-code">renderGroupHeaderActions</code>).
    </div>
    <div>
      2. Right-click any tab to run <strong style="color: var(--rd-text-main)">[VERIFIED] Tag</strong> or <strong style="color: var(--rd-text-main)">Duplicate Right</strong> (<code class="rd-panel-inline-code">getTabContextMenuItems</code>).
    </div>
    <div>
      3. Click the Split icon on a single-tab group like <code class="rd-panel-inline-code">hcm-right</code> to trigger <code class="rd-panel-inline-code">onDuplicateView</code>.
    </div>
  </div>

  <div>
    <!--
      [EN] Programmatically split the current group horizontally
      [KO] 현재 그룹을 수평 분할 (단일 탭일 경우 `onDuplicateView` 호출)
    -->
    <button
      type="button"
      class="rd-panel-btn rd-panel-btn--mono"
      onclick={() => groupId && controller.splitGroup(groupId, 'horizontal')}
    >
      Split Current Group Right
    </button>
  </div>
</div>

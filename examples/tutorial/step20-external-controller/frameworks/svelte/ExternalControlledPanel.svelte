<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `viewId`, `viewSpec`, `groupId`, `width`, `height`, and `layoutState` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 `viewId`, `viewSpec`, `groupId`, `width`, `height`, `layoutState`를 주입받습니다
  let {
    viewId,
    viewSpec,
    groupId,
    width,
    height,
    layoutState,
  }: RedDokiaViewRenderProps = $props();

  let isFocusedGroup = $derived(
    groupId !== null && layoutState.activeGroupId === groupId
  );
  let isZenMaximized = $derived(
    groupId !== null && layoutState.maximizedGroupId === groupId
  );
</script>

<div class="rd-panel-root">
  <div class="rd-panel-row-between">
    <span class="rd-panel-title">{viewSpec?.title ?? viewId}</span>
    <!--
      [EN] Highlights whether this panel's group currently holds focus
      [KO] 현재 패널이 속한 그룹의 활성 포커스 여부 표시
    -->
    <span
      style={isFocusedGroup
        ? 'display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-accent); color: var(--rd-accent);'
        : 'display: inline-flex; align-items: center; min-height: 26px; box-sizing: border-box; padding: 4px 10px; border-radius: 999px; font-size: 12px; font-weight: 600; font-family: var(--rd-font-mono); background: var(--rd-group-header-bg); border: 1px solid var(--rd-border); color: var(--rd-text-muted);'}
    >
      {isFocusedGroup ? 'ACTIVE GROUP' : 'IDLE GROUP'}
    </span>
  </div>

  <div
    style="padding: 14px 16px; border-radius: 10px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-family: var(--rd-font-mono); font-size: 13px; line-height: 1.65; font-variant-numeric: tabular-nums; color: var(--rd-text-muted); display: flex; flex-direction: column; gap: 4px;"
  >
    <div>
      groupId: <span style="color: var(--rd-text-main)">{groupId ?? 'floating'}</span>
    </div>
    <div>
      viewport: <span style="color: var(--rd-text-main)">{Math.round(width)} × {Math.round(height)} px</span>
    </div>
    <div>
      zenMode: <span style="color: var(--rd-accent-teal); font-weight: 600">{isZenMaximized ? 'MAXIMIZED' : 'SPLIT GRID'}</span>
    </div>
  </div>

  <div class="rd-panel-body">
    Use the external Host Application Toolbar above the workbench to navigate focus across adjacent groups, move the active tab right, or toggle Zen Mode imperatively.
  </div>
</div>

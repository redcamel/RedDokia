<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import {
    debugLayoutSchema,
    focusLayoutSchema,
    layoutSchema,
  } from '../layoutSchema';

  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Main code editor panel ('editor') demonstrating layout switching via `setLayout()` and the Command Palette (`Ctrl+K`).
  [KO] `setLayout()`으로 레이아웃 스키마를 즉시 전환하고 커맨드 팔레트(`Ctrl+K`)를 여는 메인 코드 에디터 패널입니다.
-->
<div style="padding: 20px">
  <h3>Editor ({Math.round(width)} × {Math.round(height)}px)</h3>
  <ul>
    <li>
      Switch workspace layouts (<code>Coding</code>, <code>Debug (50/50)</code>,
      <code>Deep Focus</code>) via <code>setLayout()</code> or
      <code>Ctrl+K</code>
    </li>
    <li>
      Press <code>Ctrl+K</code> to run custom commands registered in
      <code>commands</code>
    </li>
  </ul>
  <div style="display: flex; gap: 8px; flex-wrap: wrap">
    <button
      type="button"
      onclick={() => controller.setLayout(layoutSchema)}
    >
      Layout: Coding
    </button>
    <button
      type="button"
      onclick={() => controller.setLayout(debugLayoutSchema)}
    >
      Layout: Debug (50/50)
    </button>
    <button
      type="button"
      onclick={() => controller.setLayout(focusLayoutSchema)}
    >
      Layout: Deep Focus
    </button>
    <button type="button" onclick={() => controller.openCommandPalette()}>
      Command Palette (Ctrl+K)
    </button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
</div>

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
  [EN] Main code editor panel ('editor') demonstrating runtime layout switching via `setLayout()` and `resetLayout()`.
  [KO] `setLayout()`과 `resetLayout()`으로 레이아웃 스키마를 즉시 전환하는 메인 코드 에디터 패널입니다.
-->
<div style="padding: 20px">
  <h3>Editor ({Math.round(width)} × {Math.round(height)}px)</h3>
  <ul>
    <li>
      Switch workspace layouts (<code>Coding</code>, <code>Debug (50/50)</code>,
      <code>Deep Focus</code>) at runtime via <code>controller.setLayout(schema)</code>
    </li>
    <li>
      Call <code>controller.resetLayout()</code> to restore the initial
      <code>layout</code> schema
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
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
</div>

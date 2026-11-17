<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Main code editor panel ('editor') demonstrating preset switching via `applyPreset()` and the Command Palette (`Ctrl+K`).
  [KO] `applyPreset()`으로 레이아웃 프리셋을 전환하고 커맨드 팔레트(`Ctrl+K`)를 여는 메인 코드 에디터 패널입니다.
-->
<div style="padding: 20px">
  <h3>Editor ({Math.round(width)} × {Math.round(height)}px)</h3>
  <ul>
    <li>
      Switch workspace presets (<code>Coding</code>, <code>Debug (50/50)</code>,
      <code>Deep Focus</code>) via <code>applyPreset()</code> or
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
      onclick={() => controller.applyPreset('preset-coding')}
    >
      Preset: Coding
    </button>
    <button
      type="button"
      onclick={() => controller.applyPreset('preset-debug')}
    >
      Preset: Debug (50/50)
    </button>
    <button
      type="button"
      onclick={() => controller.applyPreset('preset-focus')}
    >
      Preset: Deep Focus
    </button>
    <button type="button" onclick={() => controller.openCommandPalette()}>
      Command Palette (Ctrl+K)
    </button>
    <button type="button" onclick={() => controller.resetLayout()}>
      Reset Layout
    </button>
  </div>
</div>

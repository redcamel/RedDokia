<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives `controller` and `layoutState` via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 제어 API(`controller`)와 `layoutState`를 주입받습니다
  let { controller, layoutState }: RedDokiaViewRenderProps = $props();
</script>

<div class="rd-panel-root">
  <strong class="rd-panel-subheading">Active Runtime State</strong>
  <div class="rd-panel-mono-card">
    themeId: <strong>{layoutState.themeId}</strong><br />
    locale: <strong>{controller.getLocale()}</strong>
  </div>
  <div class="rd-panel-body">
    Right-click any tab header, inspect the TopBar / StatusBar, or press
    <code class="rd-panel-inline-code">Ctrl+K</code> to verify instant localized
    UI strings and zero-JS-reflow CSS variable theming.
  </div>
</div>

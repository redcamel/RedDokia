<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';
  import '../../../panelStyles.css';

  // [EN] Receives live `width`, `height`, `layoutState`, and `controller` props via Svelte 5 `$props()` Runes
  // [KO] Svelte 5 `$props()` Runes로 크기(`width`, `height`), 레이아웃 상태(`layoutState`), 제어 API(`controller`)를 주입받습니다
  let { width, height, layoutState, controller }: RedDokiaViewRenderProps = $props();

  let nextTheme = $derived(layoutState.themeId === 'dark' ? 'light' : 'dark');
  let nextLocale = $derived(controller.getLocale() === 'ko' ? 'en' : 'ko');
</script>

<div class="rd-panel-root rd-panel-root--between">
  <div>
    <div>
      <span class="rd-panel-badge rd-panel-badge--accent">CUSTOM SHELL CHROME SLOTS</span>
    </div>
    <h4 class="rd-panel-title rd-panel-title--spaced">
      RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
    </h4>
    <p class="rd-panel-body">
      Inspect the custom <code class="rd-panel-inline-code">logoText="CS"</code>, TopBar right actions,
      and StatusBar telemetry badge below.
    </p>
  </div>
  <div class="rd-panel-row">
    <button type="button" class="rd-panel-btn" onclick={() => controller.setTheme(nextTheme)}>
      Switch to {nextTheme} theme
    </button>
    <button type="button" class="rd-panel-btn" onclick={() => controller.setLocale(nextLocale)}>
      Locale: {controller.getLocale().toUpperCase()} → {nextLocale.toUpperCase()}
    </button>
  </div>
</div>

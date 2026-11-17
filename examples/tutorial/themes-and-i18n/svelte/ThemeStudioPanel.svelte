<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { layoutState, controller }: RedDokiaViewRenderProps = $props();
</script>

<!--
  [EN] Interactive control center for runtime theme switching (`setTheme`) and i18n locale switching (`setLocale`).
  [KO] 런타임 테마 전환(`setTheme`)과 다국어 로케일 전환(`setLocale`)을 제어하는 스튜디오 패널입니다.
-->
<div style="padding: 16px; display: flex; flex-direction: column; gap: 14px; font-size: 13px; color: var(--rd-text-main)">
  <div>
    <div style="font-weight: 700; font-size: 15px; margin-bottom: 4px">
      Theme Studio
    </div>
    <div style="color: var(--rd-text-muted); font-size: 12px">
      Switch built-in themes and UI languages at runtime, or override specific design tokens and dictionary strings via props.
    </div>
  </div>

  <!-- 1. Built-in Theme Switcher -->
  <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="font-weight: 600">1. Built-in Theme</span>
      <code style="font-size: 11px; color: var(--rd-accent)">
        themeId: '{layoutState.themeId}'
      </code>
    </div>
    <div style="display: flex; gap: 8px">
      <button
        type="button"
        style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer"
        onclick={() => controller.setTheme('dark')}
      >
        Dark Theme
      </button>
      <button
        type="button"
        style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer"
        onclick={() => controller.setTheme('light')}
      >
        Light Theme
      </button>
    </div>
  </div>

  <!-- 2. Runtime Locale Switcher -->
  <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); display: flex; flex-direction: column; gap: 8px">
    <div style="display: flex; justify-content: space-between; align-items: center">
      <span style="font-weight: 600">2. Runtime Locale (i18n)</span>
      <code style="font-size: 11px; color: var(--rd-accent-teal)">
        getLocale(): '{controller.getLocale()}'
      </code>
    </div>
    <div style="display: flex; gap: 8px">
      <button
        type="button"
        style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer"
        onclick={() => controller.setLocale('ko')}
      >
        한국어 (ko)
      </button>
      <button
        type="button"
        style="padding: 7px 14px; border-radius: 6px; border: 1px solid var(--rd-border); background: var(--rd-editor-bg); color: var(--rd-text-main); font-weight: 600; font-size: 12px; cursor: pointer"
        onclick={() => controller.setLocale('en')}
      >
        English (en)
      </button>
    </div>
    <div style="font-size: 11.5px; color: var(--rd-text-muted)">
      Tip: After switching, open the TopBar <strong>View / Layout</strong> menus or right-click any tab header to compare Korean vs. English UI labels!
    </div>
  </div>

  <!-- 3. Token & String Overrides -->
  <div style="padding: 12px; border-radius: 8px; background: var(--rd-panel-bg); border: 1px solid var(--rd-border); font-size: 12px; line-height: 1.6">
    <div style="font-weight: 600; margin-bottom: 4px">3. Granular Prop Overrides</div>
    <div style="color: var(--rd-text-muted)">
      Pass <code>customTheme=&#123;&#123; accent: '#6366f1', islandRadius: '10px' &#125;&#125;</code> to override individual CSS tokens, and <code>localeStrings=&#123;&#123; searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...' &#125;&#125;</code> to customize specific UI strings.
    </div>
  </div>
</div>

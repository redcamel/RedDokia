/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
export default function ContextTestPanel(container: HTMLElement) {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Context Menu &amp; Tooltip Preview</h3>
      <p>
        Right-click this tab header or hover its close button (<code>×</code>)
        after switching locales in the <strong>Locale &amp; i18n</strong> tab.
      </p>
    </div>
  `;
}

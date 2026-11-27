/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const LocaleStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3>Runtime Locale &amp; String Overrides</h3>
      <p style="font-size: 13px; opacity: 0.85">Active locale: <code data-locale></code></p>
      <div style="display: flex; gap: 8px; margin-bottom: 14px">
        <button type="button" data-ko>한국어 (ko)</button>
        <button type="button" data-en>English (en)</button>
      </div>
      <ul>
        <li>Right-click any tab header to compare Korean vs. English context menu labels immediately.</li>
        <li>Hover the close button (<code>×</code>) on the sibling tab to verify <code>localeStrings.closeTabTooltip</code> override.</li>
      </ul>
    </div>
  `;

  const localeEl = container.querySelector<HTMLElement>('[data-locale]')!;
  container.querySelector('[data-ko]')!.addEventListener('click', () => {
    currentProps.controller.setLocale('ko');
    localeEl.textContent = currentProps.controller.getLocale();
  });
  container.querySelector('[data-en]')!.addEventListener('click', () => {
    currentProps.controller.setLocale('en');
    localeEl.textContent = currentProps.controller.getLocale();
  });

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    localeEl.textContent = props.controller.getLocale();
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default LocaleStudioPanel;

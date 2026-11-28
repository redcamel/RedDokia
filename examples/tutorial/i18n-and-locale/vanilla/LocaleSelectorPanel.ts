/**
 * [EN] Right-hand language selector panel that switches `ko`, `en`, and `ja` via `controller.setLocale()` and updates tab titles.
 * [KO] `controller.setLocale()`로 `ko`·`en`·`ja`를 전환하고 탭 제목을 함께 갱신하는 우측 언어 선택 패널입니다.
 */
import type {
  RedDokiaLocale,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const SELECTOR_COPY = {
  ko: {
    contentTabTitle: '로케일 & 다국어',
    selectorTabTitle: '언어 선택',
    heading: '언어 선택',
    activeLabel: '현재 로케일',
  },
  en: {
    contentTabTitle: 'Locale & i18n',
    selectorTabTitle: 'Language',
    heading: 'Language',
    activeLabel: 'Active locale',
  },
  ja: {
    contentTabTitle: 'ロケール & 多言語',
    selectorTabTitle: '言語選択',
    heading: '言語選択',
    activeLabel: '現在のロケール',
  },
} as const;

const LocaleSelectorPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 16px">
      <h4 data-heading style="margin-top: 0; margin-bottom: 6px"></h4>
      <p style="margin-top: 0; margin-bottom: 14px; font-size: 14px; opacity: 0.8">
        <span data-active-label></span>: <code data-locale></code>
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px">
        <button type="button" data-ko>한국어 (ko)</button>
        <button type="button" data-en>English (en)</button>
        <button type="button" data-ja>日本語 (ja)</button>
      </div>
    </div>
  `;

  const headingEl = container.querySelector<HTMLElement>('[data-heading]')!;
  const activeLabelEl = container.querySelector<HTMLElement>('[data-active-label]')!;
  const localeEl = container.querySelector<HTMLElement>('[data-locale]')!;
  const koBtn = container.querySelector<HTMLButtonElement>('[data-ko]')!;
  const enBtn = container.querySelector<HTMLButtonElement>('[data-en]')!;
  const jaBtn = container.querySelector<HTMLButtonElement>('[data-ja]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    const locale = props.controller.getLocale();
    const copy = SELECTOR_COPY[locale];

    headingEl.textContent = copy.heading;
    activeLabelEl.textContent = copy.activeLabel;
    localeEl.textContent = locale;

    koBtn.style.fontWeight = locale === 'ko' ? '700' : '400';
    koBtn.style.borderColor = locale === 'ko' ? 'var(--rd-accent)' : '';
    enBtn.style.fontWeight = locale === 'en' ? '700' : '400';
    enBtn.style.borderColor = locale === 'en' ? 'var(--rd-accent)' : '';
    jaBtn.style.fontWeight = locale === 'ja' ? '700' : '400';
    jaBtn.style.borderColor = locale === 'ja' ? 'var(--rd-accent)' : '';
  };

  const switchLocale = (nextLocale: RedDokiaLocale) => {
    const nextCopy = SELECTOR_COPY[nextLocale];
    // [EN] Switch RedDokia built-in context menus, tooltips, and per-locale `localeStrings`
    // [KO] RedDokia 내장 우클릭 메뉴·툴팁 및 언어별 `localeStrings` 즉시 전환
    currentProps.controller.setLocale(nextLocale);
    // [EN] Sync tab header titles with the newly selected language
    // [KO] 새로 선택한 언어에 맞춰 좌·우 탭 헤더 제목도 함께 갱신
    currentProps.controller.updateView('locale-content', {
      title: nextCopy.contentTabTitle,
    });
    currentProps.controller.updateView('locale-controls', {
      title: nextCopy.selectorTabTitle,
    });
  };

  koBtn.addEventListener('click', () => switchLocale('ko'));
  enBtn.addEventListener('click', () => switchLocale('en'));
  jaBtn.addEventListener('click', () => switchLocale('ja'));

  syncDom(initialProps);

  return { update: syncDom };
};

export default LocaleSelectorPanel;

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
    descSuffix: '로 내장 메뉴·툴팁과 탭 제목을 실시간 전환합니다.',
    hint: '언어를 전환한 뒤 탭 헤더를 우클릭해 번역된 메뉴 항목을 확인해 보세요.',
  },
  en: {
    contentTabTitle: 'Locale & i18n',
    selectorTabTitle: 'Language',
    heading: 'Language',
    activeLabel: 'Active locale',
    descSuffix: ' switches built-in menus, tooltips, and tab titles at runtime.',
    hint: 'Try switching languages and right-clicking a tab header to see localized menu items.',
  },
  ja: {
    contentTabTitle: 'ロケール & 多言語',
    selectorTabTitle: '言語選択',
    heading: '言語選択',
    activeLabel: '現在のロケール',
    descSuffix: ' で組み込みメニュー・ツールチップ・タブタイトルを即座に切り替えます。',
    hint: '言語を切り替えてタブヘッダーを右クリックし、翻訳されたメニュー項目を確認してみてください。',
  },
} as const;

const LocaleSelectorPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 18px; line-height: 1.65">
      <h3 data-heading style="margin: 0 0 8px"></h3>
      <p style="margin: 0 0 12px; opacity: 0.85">
        <span data-active-label></span>: <code data-locale></code>.
        <code>controller.setLocale()</code><span data-desc-suffix></span>
      </p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px">
        <button type="button" data-ko>한국어 (ko)</button>
        <button type="button" data-en>English (en)</button>
        <button type="button" data-ja>日本語 (ja)</button>
      </div>
      <p data-hint style="margin: 0; font-size: 14px; opacity: 0.65"></p>
    </div>
  `;

  const headingEl = container.querySelector<HTMLElement>('[data-heading]')!;
  const activeLabelEl = container.querySelector<HTMLElement>('[data-active-label]')!;
  const localeEl = container.querySelector<HTMLElement>('[data-locale]')!;
  const descSuffixEl = container.querySelector<HTMLElement>('[data-desc-suffix]')!;
  const hintEl = container.querySelector<HTMLElement>('[data-hint]')!;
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
    descSuffixEl.textContent = copy.descSuffix;
    hintEl.textContent = copy.hint;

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

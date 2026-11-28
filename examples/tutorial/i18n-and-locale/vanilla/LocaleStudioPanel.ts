/**
 * [EN] Switches built-in UI locales (`ko` / `en` / `ja`) via `controller.setLocale()` and updates both panel content and tab title in real time.
 * [KO] `controller.setLocale()`로 내장 언어(`ko`/`en`/`ja`)를 전환하고, 패널 본문과 탭 제목을 실시간으로 함께 갱신합니다.
 */
import type {
  RedDokiaLocale,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const LOCALE_COPY = {
  ko: {
    tabTitle: '로케일 & 다국어',
    heading: '실시간 로케일 전환 & 다국어 콘텐츠',
    description:
      '언어를 전환하면 이 패널의 본문과 탭 제목뿐만 아니라 RedDokia 내장 우클릭 컨텍스트 메뉴와 툴팁도 즉시 바뀝니다.',
    activeLabel: '현재 로케일',
    cardTitle: '워크스페이스 상태 요약',
    rows: [
      { label: '문서 상태', value: '모든 변경 사항 저장됨' },
      { label: '닫기 툴팁 재정의', value: '탭 닫기 (Custom)' },
      { label: '탭 우클릭 메뉴', value: '한국어 내장 메뉴 적용 중' },
    ],
    tips: [
      '상단 탭 헤더를 우클릭해 한국어·영어·일본어 컨텍스트 메뉴를 바로 비교해 보세요.',
      '탭의 닫기 버튼(×)에 마우스를 올려 localeStrings.closeTabTooltip 커스텀 툴팁을 확인해 보세요.',
    ],
  },
  en: {
    tabTitle: 'Locale & i18n',
    heading: 'Runtime Locale Switching & Localized Content',
    description:
      'Switching locales immediately updates this panel copy, the tab title, and RedDokia built-in context menus and tooltips.',
    activeLabel: 'Active locale',
    cardTitle: 'Workspace Status Summary',
    rows: [
      { label: 'Document status', value: 'All changes saved' },
      { label: 'Custom close tooltip', value: '탭 닫기 (Custom)' },
      { label: 'Tab context menu', value: 'Using built-in English labels' },
    ],
    tips: [
      'Right-click the tab header above to compare Korean, English, and Japanese context menu labels immediately.',
      'Hover the tab close button (×) to inspect the localeStrings.closeTabTooltip override.',
    ],
  },
  ja: {
    tabTitle: 'ロケール & 多言語',
    heading: 'リアルタイム言語切替 & 多言語コンテンツ',
    description:
      '言語を切り替えると、このパネルの本文やタブタイトルだけでなく、RedDokia 組み込みの右クリックメニューやツールチップも即座に更新されます。',
    activeLabel: '現在のロケール',
    cardTitle: 'ワークスペース状態サマリー',
    rows: [
      { label: 'ドキュメント状態', value: 'すべての変更を保存済み' },
      { label: '閉じるツールチップ上書き', value: '탭 닫기 (Custom)' },
      { label: 'タブ右クリックメニュー', value: '日本語の組み込みメニューを適用中' },
    ],
    tips: [
      '上部のタブヘッダーを右クリックして、韓国語・英語・日本語のコンテキストメニューを比較してみてください。',
      'タブの閉じるボタン(×)にカーソルを合わせて、localeStrings.closeTabTooltip の上書きを確認できます。',
    ],
  },
} as const;

const LocaleStudioPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;

  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-heading style="margin-top: 0; margin-bottom: 8px"></h3>
      <p data-desc style="margin-top: 0; margin-bottom: 14px; opacity: 0.85; line-height: 1.55"></p>
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 16px">
        <button type="button" data-ko>한국어 (ko)</button>
        <button type="button" data-en>English (en)</button>
        <button type="button" data-ja>日本語 (ja)</button>
        <span style="margin-left: 8px; font-size: 12px; opacity: 0.8">
          <span data-active-label></span>: <code data-locale></code>
        </span>
      </div>
      <div style="padding: 12px 14px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); margin-bottom: 14px">
        <div data-card-title style="font-weight: 600; font-size: 13px; margin-bottom: 8px"></div>
        <div data-rows style="display: grid; gap: 6px; font-size: 12.5px"></div>
      </div>
      <ul data-tips style="margin: 0; padding-left: 18px; line-height: 1.65; font-size: 13px"></ul>
    </div>
  `;

  const headingEl = container.querySelector<HTMLElement>('[data-heading]')!;
  const descEl = container.querySelector<HTMLElement>('[data-desc]')!;
  const koBtn = container.querySelector<HTMLButtonElement>('[data-ko]')!;
  const enBtn = container.querySelector<HTMLButtonElement>('[data-en]')!;
  const jaBtn = container.querySelector<HTMLButtonElement>('[data-ja]')!;
  const activeLabelEl = container.querySelector<HTMLElement>('[data-active-label]')!;
  const localeEl = container.querySelector<HTMLElement>('[data-locale]')!;
  const cardTitleEl = container.querySelector<HTMLElement>('[data-card-title]')!;
  const rowsEl = container.querySelector<HTMLElement>('[data-rows]')!;
  const tipsEl = container.querySelector<HTMLElement>('[data-tips]')!;

  const renderLocale = (locale: RedDokiaLocale) => {
    const copy = LOCALE_COPY[locale];
    headingEl.textContent = copy.heading;
    descEl.textContent = copy.description;
    activeLabelEl.textContent = copy.activeLabel;
    localeEl.textContent = locale;
    cardTitleEl.textContent = copy.cardTitle;

    koBtn.style.fontWeight = locale === 'ko' ? '700' : '400';
    koBtn.style.borderColor = locale === 'ko' ? 'var(--rd-accent)' : '';
    enBtn.style.fontWeight = locale === 'en' ? '700' : '400';
    enBtn.style.borderColor = locale === 'en' ? 'var(--rd-accent)' : '';
    jaBtn.style.fontWeight = locale === 'ja' ? '700' : '400';
    jaBtn.style.borderColor = locale === 'ja' ? 'var(--rd-accent)' : '';

    rowsEl.replaceChildren(
      ...copy.rows.map((row) => {
        const line = document.createElement('div');
        line.style.display = 'flex';
        line.style.justifyContent = 'space-between';
        line.style.gap = '12px';
        const left = document.createElement('span');
        left.style.opacity = '0.75';
        left.textContent = row.label;
        const right = document.createElement('strong');
        right.textContent = row.value;
        line.append(left, right);
        return line;
      })
    );

    tipsEl.replaceChildren(
      ...copy.tips.map((tip) => {
        const li = document.createElement('li');
        li.textContent = tip;
        return li;
      })
    );
  };

  const switchLocale = (nextLocale: RedDokiaLocale) => {
    currentProps.controller.setLocale(nextLocale);
    currentProps.controller.updateView(currentProps.viewId, {
      title: LOCALE_COPY[nextLocale].tabTitle,
    });
    renderLocale(nextLocale);
  };

  koBtn.addEventListener('click', () => switchLocale('ko'));
  enBtn.addEventListener('click', () => switchLocale('en'));
  jaBtn.addEventListener('click', () => switchLocale('ja'));

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    renderLocale(props.controller.getLocale());
  };

  syncDom(initialProps);

  return { update: syncDom };
};

export default LocaleStudioPanel;

/**
 * [EN] Renders localized workspace content that automatically updates when the active locale changes via `controller.setLocale()`.
 * [KO] `controller.setLocale()`로 로케일이 바뀔 때 본문과 상태 요약이 자동으로 갱신되는 다국어 콘텐츠 패널입니다.
 */
import type {
  RedDokiaLocale,
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const CONTENT_COPY = {
  ko: {
    heading: '실시간 로케일 전환 & 다국어 콘텐츠',
    description:
      '우측 언어 선택 패널에서 언어를 바꾸면 이 패널의 본문과 탭 제목뿐만 아니라 RedDokia 내장 우클릭 컨텍스트 메뉴와 언어별 커스텀 툴팁도 즉시 바뀝니다.',
    cardTitle: '워크스페이스 상태 요약',
    rows: [
      { label: '현재 로케일', value: 'ko (한국어)' },
      { label: '문서 상태', value: '모든 변경 사항 저장됨' },
      { label: '닫기 툴팁 재정의', value: '탭 닫기 (Custom)' },
      { label: '탭 우클릭 메뉴', value: '한국어 내장 메뉴 적용 중' },
    ],
    tips: [
      '상단 탭 헤더를 우클릭해 한국어·영어·일본어 컨텍스트 메뉴를 바로 비교해 보세요.',
      '이 탭의 닫기 버튼(×)에 마우스를 올려 언어별 localeStrings.closeTabTooltip 커스텀 툴팁을 확인해 보세요.',
    ],
  },
  en: {
    heading: 'Runtime Locale Switching & Localized Content',
    description:
      'Switching languages in the right selector panel immediately updates this panel copy, tab titles, RedDokia built-in context menus, and per-locale custom tooltips.',
    cardTitle: 'Workspace Status Summary',
    rows: [
      { label: 'Active locale', value: 'en (English)' },
      { label: 'Document status', value: 'All changes saved' },
      { label: 'Custom close tooltip', value: 'Close Tab (Custom)' },
      { label: 'Tab context menu', value: 'Using built-in English labels' },
    ],
    tips: [
      'Right-click the tab header above to compare Korean, English, and Japanese context menu labels immediately.',
      'Hover this tab close button (×) to inspect the per-locale localeStrings.closeTabTooltip override.',
    ],
  },
  ja: {
    heading: 'リアルタイム言語切替 & 多言語コンテンツ',
    description:
      '右側の言語選択パネルで言語を切り替えると、このパネルの本文やタブタイトルだけでなく、RedDokia 組み込みの右クリックメニューと言語別カスタムツールチップも即座に更新されます。',
    cardTitle: 'ワークスペース状態サマリー',
    rows: [
      { label: '現在のロケール', value: 'ja (日本語)' },
      { label: 'ドキュメント状態', value: 'すべての変更を保存済み' },
      { label: '閉じるツールチップ上書き', value: 'タブを閉じる (Custom)' },
      { label: 'タブ右クリックメニュー', value: '日本語の組み込みメニューを適用中' },
    ],
    tips: [
      '上部のタブヘッダーを右クリックして、韓国語・英語・日本語のコンテキストメニューを比較してみてください。',
      'このタブの閉じるボタン(×)にカーソルを合わせて、言語別 localeStrings.closeTabTooltip の上書きを確認できます。',
    ],
  },
} as const;

const LocaleContentPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  container.innerHTML = `
    <div style="padding: 20px">
      <h3 data-heading style="margin-top: 0; margin-bottom: 8px"></h3>
      <p data-desc style="margin-top: 0; margin-bottom: 16px; opacity: 0.85; line-height: 1.55"></p>
      <div style="padding: 12px 14px; border-radius: 8px; border: 1px solid var(--rd-border); background: var(--rd-group-header-bg); margin-bottom: 14px">
        <div data-card-title style="font-weight: 600; font-size: 13px; margin-bottom: 8px"></div>
        <div data-rows style="display: grid; gap: 6px; font-size: 14px"></div>
      </div>
      <ul data-tips style="margin: 0; padding-left: 18px; line-height: 1.65; font-size: 13px"></ul>
    </div>
  `;

  const headingEl = container.querySelector<HTMLElement>('[data-heading]')!;
  const descEl = container.querySelector<HTMLElement>('[data-desc]')!;
  const cardTitleEl = container.querySelector<HTMLElement>('[data-card-title]')!;
  const rowsEl = container.querySelector<HTMLElement>('[data-rows]')!;
  const tipsEl = container.querySelector<HTMLElement>('[data-tips]')!;

  let lastRenderedLocale: RedDokiaLocale | null = null;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    // [EN] Read `controller.getLocale()` on every store update and skip redundant DOM work
    // [KO] 스토어 갱신 시 `controller.getLocale()`을 확인해 변경된 경우에만 DOM을 갱신합니다
    const locale = props.controller.getLocale();
    if (locale === lastRenderedLocale) return;
    lastRenderedLocale = locale;

    const copy = CONTENT_COPY[locale];
    headingEl.textContent = copy.heading;
    descEl.textContent = copy.description;
    cardTitleEl.textContent = copy.cardTitle;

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

  syncDom(initialProps);

  return { update: syncDom };
};

export default LocaleContentPanel;

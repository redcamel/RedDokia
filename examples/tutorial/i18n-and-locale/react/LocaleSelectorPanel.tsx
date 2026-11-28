/**
 * [EN] Right-hand language selector panel that switches `ko`, `en`, and `ja` via `controller.setLocale()` and updates tab titles.
 * [KO] `controller.setLocale()`로 `ko`·`en`·`ja`를 전환하고 탭 제목을 함께 갱신하는 우측 언어 선택 패널입니다.
 */
import type { RedDokiaLocale, RedDokiaViewRenderProps } from 'reddokia';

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

const LOCALE_OPTIONS: ReadonlyArray<{ code: RedDokiaLocale; label: string }> = [
  { code: 'ko', label: '한국어 (ko)' },
  { code: 'en', label: 'English (en)' },
  { code: 'ja', label: '日本語 (ja)' },
];

export default function LocaleSelectorPanel({
  controller,
}: RedDokiaViewRenderProps) {
  const activeLocale = controller.getLocale();
  const copy = SELECTOR_COPY[activeLocale];

  const switchLocale = (nextLocale: RedDokiaLocale) => {
    const nextCopy = SELECTOR_COPY[nextLocale];
    controller.setLocale(nextLocale);
    controller.updateView('locale-content', { title: nextCopy.contentTabTitle });
    controller.updateView('locale-controls', { title: nextCopy.selectorTabTitle });
  };

  return (
    <div style={{ padding: 16 }}>
      <h4 style={{ marginTop: 0, marginBottom: 6 }}>{copy.heading}</h4>
      <p style={{ marginTop: 0, marginBottom: 14, fontSize: 12, opacity: 0.8 }}>
        {copy.activeLabel}: <code>{activeLocale}</code>
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
        {LOCALE_OPTIONS.map((opt) => {
          const isActive = activeLocale === opt.code;
          return (
            <button
              key={opt.code}
              type="button"
              onClick={() => switchLocale(opt.code)}
              style={{
                fontWeight: isActive ? 700 : 400,
                borderColor: isActive ? 'var(--rd-accent)' : undefined,
              }}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

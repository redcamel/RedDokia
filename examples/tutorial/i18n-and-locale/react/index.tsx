/**
 * [EN] Starts in Korean (`locale="ko"`, defaults to `'en'` when omitted) and switches `ko`/`en`/`ja` at runtime via `controller.setLocale()`.
 * [EN] `localeStrings` supports both a flat override object and a per-locale map (`{ ko, en, ja }`) applied automatically per active language.
 * [KO] 초기 언어를 한국어(`locale="ko"`, 생략 시 기본값 `'en'`)로 시작하고 `controller.setLocale()`로 `ko`/`en`/`ja`를 실시간 전환합니다.
 * [KO] `localeStrings`는 단일 객체뿐 아니라 언어별 맵(`{ ko, en, ja }`)을 지원해 언어 전환 시 각 로케일 커스텀 문구가 자동 적용됩니다.
 */
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      // [EN] Initial UI locale ('en' by default when omitted)
      // [KO] 초기 UI 로케일 설정 (생략 시 기본값 'en')
      locale="ko"
      // [EN] Per-locale UI string overrides automatically applied on language switch
      // [KO] 언어 전환 시 해당 로케일에 자동 적용되는 언어별 UI 문구 오버라이드
      localeStrings={{
        ko: { closeTabTooltip: '탭 닫기 (Custom)' },
        en: { closeTabTooltip: 'Close Tab (Custom)' },
        ja: { closeTabTooltip: 'タブを閉じる (Custom)' },
      }}
    />
  );
}

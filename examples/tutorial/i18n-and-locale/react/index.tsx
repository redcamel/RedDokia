/**
 * [EN] Switches built-in UI locales (`en` / `ko`) via `controller.setLocale()` and overrides strings via `localeStrings`.
 * [KO] `controller.setLocale()`로 내장 언어(`en`/`ko`)를 전환하고 `localeStrings`로 개별 UI 문구를 덮어씁니다.
 */
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      locale="ko"
      localeStrings={{
        closeTabTooltip: '탭 닫기 (Custom)',
      }}
    />
  );
}

import { RedDokia } from 'reddokia/react';
import { step17LayoutSchema } from '../layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

/**
 * [EN] Step 17: Built-in themes (`dark` / `light`), `customTheme` CSS token overrides, and `locale` / `localeStrings` i18n configuration.
 * [KO] Step 17: 내장 테마(`dark` / `light`), `customTheme` 디자인 토큰 오버라이드 및 `locale` / `localeStrings` 다국어 설정 예제입니다.
 */
export function Step17ThemesAndI18nExample() {
  return (
    <div style={{ width: '100%', height: '100vh' }}>
      <RedDokia
        views={step17ViewsSchema}
        layout={step17LayoutSchema}
        showTopBar={true}
        showStatusBar={true}
        defaultThemeId="dark"
        customTheme={{
          accent: '#6366f1',
          islandRadius: '10px',
        }}
        locale="ko"
        localeStrings={{
          searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...',
        }}
      />
    </div>
  );
}

export default Step17ThemesAndI18nExample;

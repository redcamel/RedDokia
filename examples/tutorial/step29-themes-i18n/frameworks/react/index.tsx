import { RedDokia } from 'reddokia/react';
import { step29LayoutSchema } from '../../layoutSchema';
import { step29ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 29 CSS-First Themes & Runtime i18n workspace in React.
 * [KO] React 환경에서 Step 29 CSS 변수 기반 테마 및 런타임 다국어(i18n) 워크스페이스를 렌더링합니다.
 */
export function Step29ThemesI18nExample() {
  return (
    <RedDokia
      views={step29ViewsSchema}
      defaultLayout={step29LayoutSchema}
      // [EN] Enable TopBar and StatusBar to inspect localized chrome strings
      // [KO] 다국어 번역이 적용된 상단 바와 상태 표시줄을 확인하기 위해 활성화
      showTopBar={true}
      showStatusBar={true}
    />
  );
}

export default Step29ThemesI18nExample;

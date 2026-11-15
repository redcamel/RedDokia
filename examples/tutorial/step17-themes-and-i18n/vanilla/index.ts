import { RedDokia } from 'reddokia';
import { step17LayoutSchema } from '../layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 17 (Themes & i18n Localization) workbench in Vanilla TypeScript.
 * [KO] Step 17 (테마 & 다국어 설정) 워크벤치를 Vanilla TypeScript 환경에서 마운트합니다.
 */
export function mountStep17ThemesAndI18n(container: HTMLElement) {
  return new RedDokia(container, {
    views: step17ViewsSchema,
    layout: step17LayoutSchema,
    showTopBar: true,
    showStatusBar: true,
    defaultThemeId: 'dark',
    customTheme: {
      accent: '#6366f1',
      islandRadius: '10px',
    },
    locale: 'ko',
    localeStrings: {
      searchCommandPlaceholder: '명령어 또는 탭 검색 (Ctrl+K)...',
    },
  });
}

const appRoot = document.getElementById('app');
if (appRoot) {
  mountStep17ThemesAndI18n(appRoot);
}

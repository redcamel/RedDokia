import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

/**
 * [EN] Mounts the Step 17 (Themes & i18n Localization) workbench in Vanilla TypeScript.
 * [KO] Step 17 (테마 & 다국어 설정) 워크벤치를 Vanilla TypeScript 환경에서 마운트합니다.
 */
export function mountApp(container: HTMLElement) {
  return new RedDokia(container, {
    views: viewsSchema,
    layout: layoutSchema,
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
  mountApp(appRoot);
}

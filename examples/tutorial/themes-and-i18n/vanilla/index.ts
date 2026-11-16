import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

/**
 * [EN] Mounts the Themes & i18n Localization workbench in Vanilla TypeScript.
 * [KO] 테마 전환, 브랜드 디자인 토큰(`customTheme`), 다국어(`locale`, `localeStrings`) 설정 워크벤치를 마운트합니다.
 */
export const dock = new RedDokia(container, {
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

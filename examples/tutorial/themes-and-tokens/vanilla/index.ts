/**
 * [EN] Switches `dark`/`light` via `controller.setTheme()` and overrides design tokens via `themeTokens`.
 * [KO] `controller.setTheme()`로 다크/라이트 테마를 전환하고 `themeTokens`로 브랜드 디자인 토큰을 덮어씁니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Overrides built-in design tokens (`accent`, `islandRadius`, etc.) live on top of any theme
  // [KO] 활성 테마 위에 브랜드 디자인 토큰(`accent`, `islandRadius` 등)을 즉석 덮어씁니다
  themeTokens: {
    accent: '#6366f1',
    islandRadius: '10px',
  },
});

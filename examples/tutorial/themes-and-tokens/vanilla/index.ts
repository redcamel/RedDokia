/**
 * [EN] Registers named custom themes (`ocean`, `warmPaper`) with `base` inheritance and per-theme overrides for `dark`/`light`, cascading over shared `themeTokens`.
 * [KO] `base` 상속 기반 커스텀 테마(`ocean`, `warmPaper`)와 내장 `dark`/`light` 개별 오버라이드를 `themes`에 등록하고, 공통 `themeTokens`와의 우선순위를 시연합니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Shared default tokens across all themes (overridden by theme-specific entries in `themes`)
  // [KO] 모든 테마에 공통 적용되는 기본 토큰 (`themes`의 개별 테마 설정이 더 우선함)
  themeTokens: {
    islandRadius: '10px',
  },
  // [EN] Named custom theme presets + per-theme overrides for built-in `dark` / `light`
  // [KO] 이름 있는 커스텀 테마 프리셋 및 내장 `dark` / `light` 개별 오버라이드
  themes: {
    dark: { accent: '#818cf8' },
    light: { accent: '#4f46e5' },
    ocean: {
      base: 'dark',
      islandRadius: '16px',
      shellBg: '#07131f',
      panelBg: '#0c1f33',
      contentsBg: '#0a1929',
      groupHeaderBg: '#102840',
      accent: '#38bdf8',
      border: '#1e3a5f',
    },
    warmPaper: {
      base: 'light',
      islandRadius: '6px',
      shellBg: '#f5efe6',
      panelBg: '#fbf8f3',
      contentsBg: '#fffdf9',
      groupHeaderBg: '#efe7da',
      accent: '#b45309',
      border: '#dfd3c3',
    },
  },
});

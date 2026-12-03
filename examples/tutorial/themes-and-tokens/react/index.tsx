/**
 * [EN] Registers custom themes (`ocean`, `warmPaper`) inheriting `dark`/`light` via `base`, plus per-theme overrides for built-in `dark`/`light`.
 * [EN] Token cascade order: built-in `base` -> shared `themeTokens` -> active `themes[id]` (most specific wins).
 * [KO] `base`로 `dark`/`light` 팔레트를 상속하는 커스텀 테마(`ocean`, `warmPaper`)와 내장 `dark`/`light` 개별 오버라이드를 `themes`에 등록합니다.
 * [KO] 토큰 우선순위: 내장 `base` → 공통 `themeTokens` → 활성 `themes[id]` (더 구체적인 테마 전용 설정이 우선).
 */
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      // [EN] Panel corner shape preset ('rounded' default | 'sharp' 0px square corners)
      // [KO] 패널 모서리 형태 프리셋 ('rounded' 기본 둥근 카드 | 'sharp' 0px 직각 모서리)
      panelShape="rounded"
      // [EN] Shared default tokens applied across every theme
      // [KO] 모든 테마에 공통 기본값으로 적용되는 디자인 토큰
      themeTokens={{
        islandRadius: '10px',
      }}
      // [EN] Per-theme overrides for built-in dark/light + custom themes inheriting via `base`
      // [KO] 내장 dark/light 개별 오버라이드 + `base` 팔레트를 상속하는 커스텀 테마 등록
      themes={{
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
      }}
    />
  );
}

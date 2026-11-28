import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace pairing the theme switcher ('theme-studio') with the live token & theme definition inspector ('theme-inspector').
 * [KO] 좌측 테마 전환 패널('theme-studio')과 우측 공통 themeTokens·활성 테마 정의 인스펙터('theme-inspector')로 구성된 워크스페이스입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      { children: ['theme-studio'], size: 360 },
      { children: ['theme-inspector'] },
    ],
  },
};

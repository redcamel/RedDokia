import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column layout pairing the Theme & Locale Controls (`center`) with a CSS Token Inspector (`right`).
 * [KO] 테마·다국어 제어 패널(`center`)과 CSS 디자인 토큰 인스펙터(`right`)로 구성된 2컬럼 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['theme-studio'],
  rightTopEdgeBar: {
    children: ['token-preview'],
    size: 300,
  },
};

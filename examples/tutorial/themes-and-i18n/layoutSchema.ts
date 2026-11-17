import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column layout pairing the Theme & Locale Controls (`contents`) with a CSS Token Inspector (`rightTopEdgeBar`).
 * [KO] 테마·다국어 제어 패널(`contents`)과 CSS 디자인 토큰 인스펙터(`rightTopEdgeBar`)로 구성된 2컬럼 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['theme-studio'],
  rightTopEdgeBar: {
    children: ['token-preview'],
    size: 300,
  },
  statusBar: true,
};

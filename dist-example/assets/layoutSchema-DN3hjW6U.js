var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace demonstrating built-in theme switching (\`setTheme\`) and brand CSS token overrides (\`customTheme\`).
 * [KO] 내장 테마 전환(\`setTheme\`)과 브랜드 CSS 디자인 토큰 오버라이드(\`customTheme\`)를 시연하는 워크스페이스입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      { children: ['theme-studio'], size: 340 },
      { children: ['token-preview'] },
    ],
  },
};
`;export{e as default};
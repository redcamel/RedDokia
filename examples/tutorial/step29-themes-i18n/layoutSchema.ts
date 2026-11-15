import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ center, right }` layout with the Theme & Locale Switcher in `center` and Live Token Inspector in `right`.
 * [KO] 중앙 테마·다국어 스위처(`center`)와 실시간 CSS 변수 인스펙터(`right`)로 구성됩니다.
 */
export const step29LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Theme and locale switch controls
  // [KO] 다크/라이트 테마 및 한국어/영어 전환 컨트롤
  center: ['theme-switcher'],

  // [EN] Right preview group inspecting active themeId and locale tokens
  // [KO] 현재 적용된 테마 색상 토큰과 로케일 상태를 보여주는 우측 인스펙터
  right: {
    views: ['token-inspector'],
    size: 360,
  },
};

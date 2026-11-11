import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Step 29 layout schema: Theme & Locale Deck on the left (60%) and Live Token Inspector on the right (40%).
 * [KO] Step 29 레이아웃 스키마: 좌측 테마·다국어 제어 데크(60%)와 우측 실시간 토큰 인스펙터(40%)로 구성됩니다.
 */
export const step29LayoutSchema: RedDokiaLayoutSchema = {
  id: 'thm-root',
  // [EN] Horizontal root split between switcher deck and token inspector
  // [KO] 테마/로케일 스위처 데크와 토큰 인스펙터 간의 루트 수평 분할
  type: 'row',
  children: [
    {
      id: 'thm-main',
      // [EN] Protected primary stage hosting theme and locale switch controls
      // [KO] 테마 및 다국어(i18n) 전환 컨트롤을 호스팅하는 보호된 중심 스테이지
      centerStage: true,
      views: ['thm-switcher'],
      weight: 60,
    },
    {
      id: 'thm-preview',
      // [EN] Right preview group inspecting active themeId and locale tokens
      // [KO] 현재 활성화된 themeId와 locale 상태를 점검하는 우측 프리뷰 그룹
      views: ['thm-inspector'],
      weight: 40,
    },
  ],
};

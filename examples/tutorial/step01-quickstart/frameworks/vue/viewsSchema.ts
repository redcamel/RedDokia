import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel.vue';
import WelcomePanel from './WelcomePanel.vue';

/**
 * [EN] View registry mapping unique view IDs to tab metadata and Vue 3 SFC (`.vue`) components.
 * [KO] 고유 뷰 ID를 탭 메타데이터 및 Vue 3 단일 파일 컴포넌트(`.vue` SFC)와 매핑하는 뷰 레지스트리입니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Unique ID referenced in layoutSchema.ts
    // [KO] layoutSchema.ts의 views 배열에서 참조하는 고유 ID
    id: 'qs-welcome',
    title: 'Welcome.vue',
    icon: 'Sparkles',
    // [EN] Pass a standard Vue 3 SFC component directly
    // [KO] 별도 래퍼 없이 표준 .vue SFC 컴포넌트를 직접 전달
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.vue',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];

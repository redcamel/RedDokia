import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel';
import WelcomePanel from './WelcomePanel';

/**
 * [EN] View registry mapping unique view IDs to tab metadata (title, icon) and React components.
 * [KO] 고유 뷰 ID를 탭 메타데이터(제목, 아이콘) 및 실제 React 패널 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Unique ID referenced in layoutSchema.ts
    // [KO] layoutSchema.ts의 views 배열에서 참조하는 고유 ID
    id: 'qs-welcome',
    title: 'Welcome.tsx',
    icon: 'Sparkles',
    // [EN] Pass a standard React functional component directly
    // [KO] 별도 래퍼 없이 표준 React 함수 컴포넌트를 직접 전달
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.tsx',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];

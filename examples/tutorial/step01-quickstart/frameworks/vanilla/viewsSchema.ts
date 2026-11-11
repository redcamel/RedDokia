import type { RedDokiaViewSchema } from 'reddokia';
import LiveBoundsPanel from './LiveBoundsPanel';
import WelcomePanel from './WelcomePanel';

/**
 * [EN] View registry mapping unique view IDs to tab metadata and pure DOM mount handlers.
 * [KO] 고유 뷰 ID를 탭 메타데이터 및 순수 DOM 마운트 핸들러 함수와 매핑하는 뷰 레지스트리입니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    // [EN] Unique ID referenced in layoutSchema.ts
    // [KO] layoutSchema.ts의 views 배열에서 참조하는 고유 ID
    id: 'qs-welcome',
    title: 'Welcome.ts',
    icon: 'Sparkles',
    // [EN] Pass a pure DOM mount function (`RedDokiaViewMountHandler`) directly
    // [KO] 순수 DOM 마운트 핸들러 함수를 직접 연결
    component: WelcomePanel,
  },
  {
    id: 'qs-inspector',
    title: 'LiveBounds.ts',
    icon: 'Layers',
    component: LiveBoundsPanel,
  },
];

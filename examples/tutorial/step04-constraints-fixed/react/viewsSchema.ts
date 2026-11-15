import type { RedDokiaViewSchema } from 'reddokia';
import ConstFixedNavPanel from './ConstFixedNavPanel';
import ConstFlexStagePanel from './ConstFlexStagePanel';
import ConstSnapInspectorPanel from './ConstSnapInspectorPanel';

/**
 * [EN] View registry mapping the 3 constrained panels to React functional components.
 * [KO] 크기 제약·고정·스냅이 설정된 3개 뷰 ID를 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step04ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'const-fixed-nav',
    title: 'Fixed Nav',
    icon: 'Lock',
    defaultRole: 'tool',
    component: ConstFixedNavPanel,
  },
  {
    id: 'const-flex-stage',
    title: 'Elastic Stage',
    icon: 'Maximize2',
    defaultRole: 'document',
    component: ConstFlexStagePanel,
  },
  {
    id: 'const-snap-inspector',
    title: 'Snap Inspector',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: ConstSnapInspectorPanel,
  },
];

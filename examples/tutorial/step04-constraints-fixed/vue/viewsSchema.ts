import type { RedDokiaViewSchema } from 'reddokia';
import FixedNavPanel from './FixedNavPanel.vue';
import ElasticStagePanel from './ElasticStagePanel.vue';
import SnapInspectorPanel from './SnapInspectorPanel.vue';

/**
 * [EN] View registry mapping the 3 constrained panels to Vue 3 Single-File Components (`.vue`).
 * [KO] 크기 제약·고정·스냅이 설정된 3개 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step04ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'fixed-nav',
    title: 'Fixed Nav',
    icon: 'Lock',
    defaultRole: 'tool',
    component: FixedNavPanel,
  },
  {
    id: 'elastic-stage',
    title: 'Elastic Stage',
    icon: 'Maximize2',
    defaultRole: 'document',
    component: ElasticStagePanel,
  },
  {
    id: 'snap-inspector',
    title: 'Snap Inspector',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: SnapInspectorPanel,
  },
];

import type { RedDokiaViewSchema } from 'reddokia';
import FixedNavPanel from './FixedNavPanel.svelte';
import ElasticStagePanel from './ElasticStagePanel.svelte';
import SnapInspectorPanel from './SnapInspectorPanel.svelte';

/**
 * [EN] View registry mapping the 3 constrained panels to Svelte 5 components (`.svelte`).
 * [KO] 크기 제약·고정·스냅이 설정된 3개 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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

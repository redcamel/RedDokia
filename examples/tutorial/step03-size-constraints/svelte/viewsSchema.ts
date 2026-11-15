import type { RedDokiaViewSchema } from 'reddokia';
import FixedSidebarPanel from './FixedSidebarPanel.svelte';
import ElasticCenterPanel from './ElasticCenterPanel.svelte';
import SnapInspectorPanel from './SnapInspectorPanel.svelte';

/**
 * [EN] Register the 3 size-constrained panels (`fixed-nav`, `elastic-stage`, `snap-inspector`).
 * [KO] 크기 제약 옵션이 적용된 3개 패널(`fixed-nav`, `elastic-stage`, `snap-inspector`)을 등록합니다.
 */
export const step03ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'fixed-nav', title: 'Fixed Sidebar', component: FixedSidebarPanel },
  { id: 'elastic-stage', title: 'Elastic Center', component: ElasticCenterPanel },
  { id: 'snap-inspector', title: 'Snap Inspector', component: SnapInspectorPanel },
];

import type { RedDokiaViewSchema } from 'reddokia';
import FixedSidebarPanel from './FixedSidebarPanel.svelte';
import ElasticCenterPanel from './ElasticCenterPanel.svelte';
import SnapInspectorPanel from './SnapInspectorPanel.svelte';

/**
 * [EN] Register the 3 size-constrained groups (`fixed-nav`, `elastic-stage`, `snap-inspector`) inside `contents`.
 * [KO] `contents` 내부에 배치될 크기 제약 3개 그룹(`fixed-nav`, `elastic-stage`, `snap-inspector`)을 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'fixed-nav', title: 'Fixed Group', component: FixedSidebarPanel },
  { id: 'elastic-stage', title: 'Elastic Group', component: ElasticCenterPanel },
  { id: 'snap-inspector', title: 'Snap Group', component: SnapInspectorPanel },
];

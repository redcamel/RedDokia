import type { RedDokiaViewSchema } from 'reddokia';
import EntityDetailPanel from './EntityDetailPanel.vue';
import InspectorPanel from './InspectorPanel.vue';
import SpawnerPanel from './SpawnerPanel.vue';

/**
 * [EN] View registry with the spawner sidebar, parameterized `entity-template` view, and inspector panel in Vue 3.
 * [KO] Vue 3 환경에서 스포너 사이드바, `entity-template` 복제 원본 뷰, 인스펙터 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const step12ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'spawner',
    title: 'Entity Spawner',
    icon: 'PlusCircle',
    closable: false,
    component: SpawnerPanel,
  },
  {
    id: 'entity-template',
    templateId: 'entity-template',
    title: 'Entity #1 (Default)',
    icon: 'Box',
    renamable: true,
    params: {
      entityName: 'PlayerRig',
      hp: 100,
    },
    component: EntityDetailPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: 'Sliders',
    component: InspectorPanel,
  },
];

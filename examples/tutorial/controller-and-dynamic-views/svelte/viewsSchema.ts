import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EntityDetailPanel from './EntityDetailPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import SpawnerPanel from './SpawnerPanel.svelte';

/**
 * [EN] View registry with the spawner sidebar, parameterized `entity-template` view, and inspector panel in Svelte 5.
 * [KO] Svelte 5 환경에서 스포너 사이드바, `entity-template` 복제 원본 뷰, 인스펙터 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'spawner',
    title: 'Spawner',
    icon: RedDokiaIcons.Sparkles,
    closable: false,
    component: SpawnerPanel,
  },
  {
    // [EN] Base template view cloned dynamically via `controller.openView(id, { templateId, params })`
    // [KO] `controller.openView(id, { templateId, params })`로 동적 복제되는 기준 템플릿 뷰
    id: 'entity-template',
    templateId: 'entity-template',
    title: 'Entity Detail #1',
    icon: RedDokiaIcons.Box,
    params: {
      entityName: 'PlayerRig',
      hp: 100,
    },
    component: EntityDetailPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: RedDokiaIcons.Sliders,
    component: InspectorPanel,
  },
];

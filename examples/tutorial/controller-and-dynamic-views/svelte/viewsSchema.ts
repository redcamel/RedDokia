import { type RedDokiaViewSchema } from 'reddokia';
import boxIcon from '../../../common/icons/box.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';
import EntityDetailPanel from './EntityDetailPanel.svelte';
import SpawnerPanel from './SpawnerPanel.svelte';

/**
 * [EN] View registry mapping the spawner sidebar and parameterized `entity-template` view in Svelte 5.
 * [KO] Svelte 5 환경에서 스포너 사이드바와 `entity-template` 복제 원본 뷰를 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'spawner',
    title: 'Sidebar',
    icon: sparklesIcon,
    closable: false,
    component: SpawnerPanel,
  },
  {
    // [EN] Base template view cloned dynamically via `controller.openView(id, { templateId, params })`
    // [KO] `controller.openView(id, { templateId, params })`로 동적 복제되는 기준 템플릿 뷰
    id: 'entity-template',
    templateId: 'entity-template',
    title: 'Entity Detail #1',
    icon: boxIcon,
    params: {
      entityName: 'PlayerRig',
      hp: 100,
    },
    component: EntityDetailPanel,
  },
];

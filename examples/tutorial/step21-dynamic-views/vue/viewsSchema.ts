import type { RedDokiaViewSchema } from 'reddokia';
import DynSpawnerPanel from './DynSpawnerPanel.vue';
import DynTemplatePanel from './DynTemplatePanel.vue';

/**
 * [EN] View registry with the spawner panel and the base `dyn-template` view used by `templateId` in Vue 3.
 * [KO] 스포너 패널과 `templateId` 복제 원본인 `dyn-template` 뷰를 Vue 3 SFC(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step21ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dyn-spawner',
    title: 'Instance Spawner',
    closable: false,
    component: DynSpawnerPanel,
  },
  {
    id: 'dyn-template',
    title: 'Template #0',
    badge: 'BASE',
    renamable: true,
    params: {
      entity: 'CameraRig',
      fov: 60,
      source: 'static-schema',
    },
    component: DynTemplatePanel,
  },
];

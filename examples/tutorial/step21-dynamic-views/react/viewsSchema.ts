import type { RedDokiaViewSchema } from 'reddokia';
import DynSpawnerPanel from './DynSpawnerPanel';
import DynTemplatePanel from './DynTemplatePanel';

/**
 * [EN] View registry with the spawner panel and the base `dyn-template` view used by `templateId`.
 * [KO] 스포너 패널과 `templateId` 복제 원본으로 사용되는 `dyn-template` 뷰를 매핑하는 React 뷰 레지스트리입니다.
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

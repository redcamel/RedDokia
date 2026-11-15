import type { RedDokiaViewSchema } from 'reddokia';
import SpawnerPanel from './SpawnerPanel.svelte';
import TemplatePanel from './TemplatePanel.svelte';

/**
 * [EN] View registry with the spawner panel and the base `template` view used by `templateId` in Svelte 5.
 * [KO] 스포너 패널과 `templateId` 복제 원본인 `template` 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step21ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'spawner',
    title: 'Instance Spawner',
    closable: false,
    component: SpawnerPanel,
  },
  {
    id: 'template',
    title: 'Template #0',
    badge: 'BASE',
    renamable: true,
    params: {
      entity: 'CameraRig',
      fov: 60,
      source: 'static-schema',
    },
    component: TemplatePanel,
  },
];

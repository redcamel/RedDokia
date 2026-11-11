import type { RedDokiaViewSchema } from 'reddokia';
import HeaderContextMenuPanel from './HeaderContextMenuPanel.vue';

/**
 * [EN] View registry mapping the 3 pipeline/log views to the Vue 3 SFC (`.vue`).
 * [KO] 3개의 파이프라인 및 로그 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step19ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'hcm-task-1',
    title: 'Pipeline Stage A',
    icon: 'Layers',
    component: HeaderContextMenuPanel,
  },
  {
    id: 'hcm-task-2',
    title: 'Pipeline Stage B',
    icon: 'Cpu',
    component: HeaderContextMenuPanel,
  },
  {
    id: 'hcm-logs',
    title: 'Runtime Stream',
    icon: 'Terminal',
    component: HeaderContextMenuPanel,
  },
];

import type { RedDokiaViewSchema } from 'reddokia';
import HeaderContextMenuPanel from './HeaderContextMenuPanel.svelte';

/**
 * [EN] View registry mapping the 3 pipeline/log views to the Svelte 5 component (`.svelte`).
 * [KO] 3개의 파이프라인 및 로그 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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

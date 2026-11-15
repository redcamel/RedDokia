import type { RedDokiaViewSchema } from 'reddokia';
import InspectorAPanel from './InspectorAPanel.svelte';
import InspectorBPanel from './InspectorBPanel.svelte';
import WorkspacePanel from './WorkspacePanel.svelte';

/**
 * [EN] View registry mapping the Floating Control Deck and 2 Inspector panels to Svelte 5 components (`.svelte`).
 * [KO] 플로팅 컨트롤 데크와 2개의 인스펙터 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step23ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'workspace',
    title: 'Floating Control Deck',
    closable: false,
    component: WorkspacePanel,
  },
  {
    id: 'inspector-a',
    title: 'Inspector A',
    component: InspectorAPanel,
  },
  {
    id: 'inspector-b',
    title: 'Inspector B',
    component: InspectorBPanel,
  },
];

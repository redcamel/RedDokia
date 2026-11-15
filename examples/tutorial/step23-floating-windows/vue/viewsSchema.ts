import type { RedDokiaViewSchema } from 'reddokia';
import FltInspectorAPanel from './FltInspectorAPanel.vue';
import FltInspectorBPanel from './FltInspectorBPanel.vue';
import FltWorkspacePanel from './FltWorkspacePanel.vue';

/**
 * [EN] View registry mapping the Floating Control Deck and 2 Inspector panels to Vue 3 SFCs (`.vue`).
 * [KO] 플로팅 컨트롤 데크와 2개의 인스펙터 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step23ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'flt-workspace',
    title: 'Floating Control Deck',
    closable: false,
    component: FltWorkspacePanel,
  },
  {
    id: 'flt-inspector-a',
    title: 'Inspector A',
    component: FltInspectorAPanel,
  },
  {
    id: 'flt-inspector-b',
    title: 'Inspector B',
    component: FltInspectorBPanel,
  },
];

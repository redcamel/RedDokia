import type { RedDokiaViewSchema } from 'reddokia';
import FltInspectorAPanel from './FltInspectorAPanel';
import FltInspectorBPanel from './FltInspectorBPanel';
import FltWorkspacePanel from './FltWorkspacePanel';

/**
 * [EN] View registry mapping the Floating Control Deck and 2 Inspector panels to Vanilla DOM mount handlers.
 * [KO] 플로팅 컨트롤 데크와 2개의 인스펙터 뷰를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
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

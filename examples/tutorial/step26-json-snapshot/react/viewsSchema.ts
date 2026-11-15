import type { RedDokiaViewSchema } from 'reddokia';
import SandboxAPanel from './SandboxAPanel';
import SandboxBPanel from './SandboxBPanel';
import SerializerPanel from './SerializerPanel';

/**
 * [EN] View registry mapping the Step 26 JSON snapshot panels to React functional components.
 * [KO] Step 26 JSON 스냅샷 패널들을 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step26ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'serializer',
    title: 'JSON Snapshot Studio',
    closable: false,
    component: SerializerPanel,
  },
  {
    id: 'sandbox-a',
    title: 'Sandbox A',
    component: SandboxAPanel,
  },
  {
    id: 'sandbox-b',
    title: 'Sandbox B',
    component: SandboxBPanel,
  },
];

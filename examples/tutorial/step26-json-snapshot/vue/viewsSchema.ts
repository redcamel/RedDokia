import type { RedDokiaViewSchema } from 'reddokia';
import SandboxAPanel from './SandboxAPanel.vue';
import SandboxBPanel from './SandboxBPanel.vue';
import SerializerPanel from './SerializerPanel.vue';

/**
 * [EN] View registry mapping the Step 26 JSON snapshot panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 26 JSON 스냅샷 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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

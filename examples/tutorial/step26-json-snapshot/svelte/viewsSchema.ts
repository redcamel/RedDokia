import type { RedDokiaViewSchema } from 'reddokia';
import SandboxAPanel from './SandboxAPanel.svelte';
import SandboxBPanel from './SandboxBPanel.svelte';
import SerializerPanel from './SerializerPanel.svelte';

/**
 * [EN] View registry mapping the Step 26 JSON snapshot panels to Svelte 5 components (`.svelte`).
 * [KO] Step 26 JSON 스냅샷 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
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

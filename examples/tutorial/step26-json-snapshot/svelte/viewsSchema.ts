import type { RedDokiaViewSchema } from 'reddokia';
import SnapSandboxAPanel from './SnapSandboxAPanel.svelte';
import SnapSandboxBPanel from './SnapSandboxBPanel.svelte';
import SnapSerializerPanel from './SnapSerializerPanel.svelte';

/**
 * [EN] View registry mapping the Step 26 JSON snapshot panels to Svelte 5 components (`.svelte`).
 * [KO] Step 26 JSON 스냅샷 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step26ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'snap-serializer',
    title: 'JSON Snapshot Studio',
    closable: false,
    component: SnapSerializerPanel,
  },
  {
    id: 'snap-sandbox-a',
    title: 'Sandbox A',
    component: SnapSandboxAPanel,
  },
  {
    id: 'snap-sandbox-b',
    title: 'Sandbox B',
    component: SnapSandboxBPanel,
  },
];

var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import PersistenceStudioPanel from './PersistenceStudioPanel.svelte';
import SandboxPanel from './SandboxPanel.svelte';

/**
 * [EN] View registry mapping the Persistence & History Studio and 3 Sandbox panels in Svelte 5.
 * [KO] Svelte 5 환경에서 저장·히스토리 스튜디오 패널과 3개의 샌드박스 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'persistence-studio',
    title: 'Persistence Studio',
    icon: RedDokiaIcons.Database,
    closable: false,
    component: PersistenceStudioPanel,
  },
  {
    id: 'sandbox-a',
    title: 'Sandbox A',
    icon: RedDokiaIcons.Box,
    component: SandboxPanel,
  },
  {
    id: 'sandbox-b',
    title: 'Sandbox B',
    icon: RedDokiaIcons.Layers,
    component: SandboxPanel,
  },
  {
    id: 'sandbox-c',
    title: 'Sandbox C',
    icon: RedDokiaIcons.Sparkles,
    component: SandboxPanel,
  },
];
`;export{e as default};
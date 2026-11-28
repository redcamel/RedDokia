import { type RedDokiaViewSchema } from 'reddokia';
import boxIcon from '../../../common/icons/box.svg?raw';
import databaseIcon from '../../../common/icons/database.svg?raw';
import PersistenceStudioPanel from './PersistenceStudioPanel.svelte';
import SandboxPanel from './SandboxPanel.svelte';

/**
 * [EN] View registry mapping Persistence Studio and the Sandbox panel in Svelte 5.
 * [KO] Svelte 5 환경에서 Persistence Studio와 Sandbox 패널을 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'persistence-studio',
    title: 'Persistence Studio',
    icon: databaseIcon,
    closable: false,
    component: PersistenceStudioPanel,
  },
  {
    id: 'sandbox',
    title: 'Sandbox',
    icon: boxIcon,
    component: SandboxPanel,
  },
];

import type { RedDokiaViewSchema } from 'reddokia';
import BulkCloseMruPanel from './BulkCloseMruPanel.vue';

/**
 * [EN] View registry mapping the 5 MRU/bulk-close tabs to the Vue 3 SFC (`.vue`).
 * [KO] 5개의 MRU 및 일괄 닫기 테스트용 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step17ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'mru-pinned',
    title: 'Pinned Hub',
    icon: 'Shield',
    pinned: true,
    component: BulkCloseMruPanel,
  },
  {
    id: 'mru-tab-a',
    title: 'Module_A.ts',
    icon: 'FileCode',
    component: BulkCloseMruPanel,
  },
  {
    id: 'mru-tab-b',
    title: 'Module_B.ts',
    icon: 'FileCode',
    component: BulkCloseMruPanel,
  },
  {
    id: 'mru-dirty-c',
    title: 'Unsaved_C.ts',
    icon: 'Flame',
    dirty: true,
    component: BulkCloseMruPanel,
  },
  {
    id: 'mru-tab-d',
    title: 'Module_D.ts',
    icon: 'FileText',
    component: BulkCloseMruPanel,
  },
];

import type { RedDokiaViewSchema } from 'reddokia';
import ScratchpadPanel from './ScratchpadPanel.svelte';
import DocumentPanel from './DocumentPanel.svelte';
import LockedPreviewPanel from './LockedPreviewPanel.svelte';

/**
 * [EN] Register `scratchpad`, two center documents (`main-doc`, `readme-doc`), and the locked `live-preview` view.
 * [KO] `scratchpad`, 중앙 문서 2개(`main-doc`, `readme-doc`), 잠금 프리뷰(`live-preview`) 뷰를 등록합니다.
 */
export const step04ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'scratchpad', title: 'Scratchpad', component: ScratchpadPanel },
  { id: 'main-doc', title: 'Document A', component: DocumentPanel },
  { id: 'readme-doc', title: 'Document B', component: DocumentPanel },
  { id: 'live-preview', title: 'Locked Preview', component: LockedPreviewPanel },
];

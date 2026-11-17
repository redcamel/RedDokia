import type { RedDokiaViewSchema } from 'reddokia';
import ScratchpadPanel from './ScratchpadPanel.svelte';
import DocumentAPanel from './DocumentAPanel.svelte';
import DocumentBPanel from './DocumentBPanel.svelte';
import LockedPreviewPanel from './LockedPreviewPanel.svelte';

/**
 * [EN] Register `scratchpad`, two main-stage documents (`main-doc`, `readme-doc`), and the locked `live-preview` view.
 * [KO] 일반 그룹(`scratchpad`), 보호된 메인 문서 2개(`main-doc`, `readme-doc`), 잠금 프리뷰(`live-preview`) 뷰를 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'scratchpad', title: 'Scratchpad', component: ScratchpadPanel },
  { id: 'main-doc', title: 'Document A', component: DocumentAPanel },
  { id: 'readme-doc', title: 'Document B', component: DocumentBPanel },
  { id: 'live-preview', title: 'Locked Preview', component: LockedPreviewPanel },
];

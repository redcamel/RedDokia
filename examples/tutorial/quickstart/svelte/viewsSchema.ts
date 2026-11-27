import type { RedDokiaViewSchema } from 'reddokia';
import ExplorerPanel from './ExplorerPanel.svelte';
import PreviewPanel from './PreviewPanel.svelte';

/**
 * [EN] Register each view with a unique `id` and `component`.
 * [EN] If `title` is omitted (`'explorer'`), RedDokia auto-formats `id` into `'Explorer'`.
 * [KO] 각 패널의 고유 `id`와 `component`를 등록합니다.
 * [KO] `title`을 생략하면(`'explorer'`) `id`를 기반으로 탭 제목(`'Explorer'`)이 자동 생성됩니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  // [EN] Omitting `title` auto-formats `id` into "Explorer"
  // [KO] `title`을 생략하면 `id`를 "Explorer"로 자동 포맷합니다
  { id: 'explorer', component: ExplorerPanel },
  { id: 'preview', title: 'Preview', component: PreviewPanel },
];

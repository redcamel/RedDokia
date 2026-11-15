import type { RedDokiaViewSchema } from 'reddokia';
import WelcomePanel from './WelcomePanel.svelte';
import LiveBoundsPanel from './LiveBoundsPanel.svelte';

/**
 * [EN] Register each view with a unique `id`, tab `title`, and `component`.
 * [KO] 각 패널의 고유 `id`, 탭 제목(`title`), 렌더링할 `component`를 등록합니다.
 */
export const step01ViewsSchema: RedDokiaViewSchema[] = [
  { id: 'qs-welcome', title: 'Welcome', component: WelcomePanel },
  { id: 'qs-inspector', title: 'Preview', component: LiveBoundsPanel },
];

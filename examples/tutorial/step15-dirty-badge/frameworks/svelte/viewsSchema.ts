import type { RedDokiaViewSchema } from 'reddokia';
import DiagnosticsBadgePanel from './DiagnosticsBadgePanel.svelte';
import DirtyDocPanel from './DirtyDocPanel.svelte';

/**
 * [EN] View registry mapping the dirty-tracked document and badge-counter diagnostics panels to Svelte 5 components (`.svelte`).
 * [KO] 미저장 표시 문서 탭과 배지 카운터 진단 탭 뷰 ID를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step15ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dirty-doc',
    title: 'AppConfig.json',
    icon: 'FileCode',
    dirty: true,
    component: DirtyDocPanel,
  },
  {
    id: 'dirty-problems',
    title: 'Diagnostics',
    icon: 'AlertCircle',
    badge: 3,
    component: DiagnosticsBadgePanel,
  },
];

import type { RedDokiaViewSchema } from 'reddokia';
import DiagnosticsBadgePanel from './DiagnosticsBadgePanel.vue';
import DirtyDocPanel from './DirtyDocPanel.vue';

/**
 * [EN] View registry mapping the dirty-tracked document and badge-counter diagnostics panels to Vue 3 SFCs (`.vue`).
 * [KO] 미저장 표시 문서 탭과 배지 카운터 진단 탭 뷰 ID를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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

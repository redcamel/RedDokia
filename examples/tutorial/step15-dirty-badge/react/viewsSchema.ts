import type { RedDokiaViewSchema } from 'reddokia';
import DiagnosticsBadgePanel from './DiagnosticsBadgePanel';
import DirtyDocPanel from './DirtyDocPanel';

/**
 * [EN] View registry mapping the dirty-tracked document and badge-counter diagnostics panels to React components.
 * [KO] 미저장 표시 문서 탭과 배지 카운터 진단 탭 뷰 ID를 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step15ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dirty-doc',
    title: 'AppConfig.json',
    icon: 'FileCode',
    // [EN] Displays an unsaved dot indicator (●) on the tab header
    // [KO] 탭 헤더에 미저장 점(●) 인디케이터 표시
    dirty: true,
    component: DirtyDocPanel,
  },
  {
    id: 'dirty-problems',
    title: 'Diagnostics',
    icon: 'AlertCircle',
    // [EN] Displays a numeric or text notification pill on the tab header
    // [KO] 탭 헤더에 숫자/텍스트 알림 배지 표시
    badge: 3,
    component: DiagnosticsBadgePanel,
  },
];

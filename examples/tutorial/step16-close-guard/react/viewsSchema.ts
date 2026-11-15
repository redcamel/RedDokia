import type { RedDokiaViewSchema } from 'reddokia';
import CloseGuardPanel from './CloseGuardPanel';

/**
 * [EN] View registry mapping the unsaved draft tab and saved notes tab to the React panel component.
 * [KO] 미저장 초안 탭과 저장된 노트 탭 뷰 ID를 React 함수 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step16ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'guard-unsaved-doc',
    title: 'Unsaved_Draft.ts',
    icon: 'FileCode',
    // [EN] Starts dirty so closing this tab triggers the async confirmation modal
    // [KO] 미저장 상태로 시작하여 닫기 시도 시 비동기 확인 모달을 호출
    dirty: true,
    component: CloseGuardPanel,
  },
  {
    id: 'guard-clean-doc',
    title: 'Saved_Notes.md',
    icon: 'FileText',
    dirty: false,
    component: CloseGuardPanel,
  },
];

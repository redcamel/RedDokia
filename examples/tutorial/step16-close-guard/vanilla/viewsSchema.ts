import type { RedDokiaViewSchema } from 'reddokia';
import CloseGuardPanel from './CloseGuardPanel';

/**
 * [EN] View registry mapping the unsaved draft tab and saved notes tab to the Vanilla DOM mount handler.
 * [KO] 미저장 초안 탭과 저장된 노트 탭 뷰 ID를 순수 JS/TS DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const step16ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'guard-unsaved-doc',
    title: 'Unsaved_Draft.ts',
    icon: 'FileCode',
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

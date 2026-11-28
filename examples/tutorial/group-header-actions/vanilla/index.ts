/**
 * [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel) in Vanilla TS.
 * [KO] Vanilla TS 환경에서 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import GlobalActions from './GlobalActions';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  // [EN] Global header actions shown on every group unless the active view defines `viewSchema.groupActions`
  // [KO] 활성 뷰에 `viewSchema.groupActions`가 없을 때 모든 그룹 헤더 우측에 표시되는 전역 액션 슬롯
  groupActions: GlobalActions,
});

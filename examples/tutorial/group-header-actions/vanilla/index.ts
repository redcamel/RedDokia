/**
 * [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
 * [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
 */
import { RedDokia } from 'reddokia';
import { layoutSchema } from '../layoutSchema';
import GlobalActions from './GlobalActions';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

export const dock = new RedDokia(container, {
  views: viewsSchema,
  layout: layoutSchema,
  groupActions: GlobalActions,
});

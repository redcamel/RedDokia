import { type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import { mountCloseGuardPanel } from './CloseGuardPanel';

/**
 * [EN] View registry comparing a view using global `onBeforeCloseView` (left) with a view defining its own `onBeforeClose` override (right).
 * [KO] 글로벌 `onBeforeCloseView`를 따르는 좌측 뷰와 `onBeforeClose`를 직접 선언한 우측 뷰를 비교하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'global-guard',
    title: 'Global Guard',
    icon: fileCodeIcon,
    // [EN] No per-view guard: closing falls back to the global `onBeforeCloseView` modal
    // [KO] 뷰 개별 가드 없음: 닫기 시도 시 글로벌 `onBeforeCloseView` 모달이 실행됩니다
    dirty: true,
    component: mountCloseGuardPanel,
  },
  {
    id: 'view-guard',
    title: 'Per-View Guard',
    icon: fileTextIcon,
    dirty: true,
    // [EN] Per-view `onBeforeClose` takes precedence over the global `onBeforeCloseView`
    // [KO] 개별 뷰에 선언한 `onBeforeClose`가 전역 `onBeforeCloseView`보다 우선 실행됩니다
    onBeforeClose: (_viewId, view) =>
      window.confirm(
        `[Per-View Guard] Close "${view?.title ?? 'Per-View Guard'}" via viewSchema.onBeforeClose?`
      ),
    component: mountCloseGuardPanel,
  },
];

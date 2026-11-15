import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Simplest layout: place view IDs in `left` and `center` arrays.
 * [KO] 가장 단순한 레이아웃 정의: `left`(좌측)와 `center`(중앙)에 표시할 뷰 ID를 배열로 나열합니다.
 */
export const step01LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left sidebar panel
  // [KO] 좌측 사이드바 영역에 배치할 탭 목록
  left: ['qs-welcome'],

  // [EN] Main center workspace panel
  // [KO] 중앙 메인 작업 영역에 배치할 탭 목록
  center: ['qs-inspector'],
};

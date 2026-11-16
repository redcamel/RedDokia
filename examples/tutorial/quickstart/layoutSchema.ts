import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Simplest layout: place view IDs in `leftTopEdgeBar` and `contents` arrays.
 * [KO] 가장 단순한 레이아웃 정의: `leftTopEdgeBar`(좌측)와 `contents`(중앙)에 표시할 뷰 ID를 배열로 나열합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left sidebar panel
  // [KO] 좌측 사이드바 영역에 배치할 탭 목록
  leftTopEdgeBar: ['explorer'],

  // [EN] Main contents workspace panel
  // [KO] 중앙 메인 작업 영역에 배치할 탭 목록
  contents: ['preview'],
};

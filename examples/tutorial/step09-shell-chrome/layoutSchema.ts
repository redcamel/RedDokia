import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 2-column full workbench shell layout with a left sidebar (`edgeSlot: 'left-top'`) and a primary editor stage (`centerStage: true`).
 * [KO] 좌측 사이드바(`edgeSlot: 'left-top'`)와 중앙 에디터 스테이지(`centerStage: true`)로 구성된 풀 워크벤치 쉘 스키마입니다.
 */
export const step09LayoutSchema: RedDokiaLayoutSchema = {
  id: 'chrome-root',
  type: 'row',
  children: [
    // [EN] Left workspace sidebar synced with TopBar View menu and EdgeBar rail
    // [KO] 상단 View 메뉴 및 좌측 EdgeBar 레일과 자동 동기화되는 좌측 사이드바
    {
      id: 'chrome-left',
      edgeSlot: 'left-top',
      views: ['chrome-nav'],
      size: 220,
    },
    // [EN] Primary editor stage ('chrome-center')
    // [KO] 중앙 메인 에디터 영역 ('chrome-center')
    {
      id: 'chrome-center',
      centerStage: true,
      views: ['chrome-editor'],
      weight: 1000,
    },
  ],
};

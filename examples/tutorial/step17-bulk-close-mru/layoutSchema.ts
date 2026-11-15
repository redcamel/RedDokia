import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single `center` group containing 5 tabs (1 pinned, 1 dirty, 3 saved) to test MRU focus and bulk close commands.
 * [KO] 고정 탭 1개, 미저장(dirty) 탭 1개, 저장 완료 탭 3개로 구성된 `center` 그룹에서 일괄 닫기 및 MRU 포커스 복귀를 테스트합니다.
 */
export const step17LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Initial tab order with Pinned Hub first and Unsaved_C.ts marked dirty
  // [KO] 초기 탭 배열: 고정 탭(Pinned Hub)과 미저장 탭(Unsaved_C.ts) 포함, 시작 활성 탭은 'mru-tab-b'
  center: {
    views: [
      'mru-pinned',
      'mru-tab-a',
      'mru-tab-b',
      'mru-dirty-c',
      'mru-tab-d',
    ],
    activeViewId: 'mru-tab-b',
  },
};

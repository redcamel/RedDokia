import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Single group containing 5 tabs (1 pinned, 1 dirty, 3 saved) to test MRU activation and bulk close commands.
 * [KO] 고정 탭 1개, 미저장(dirty) 탭 1개, 일반 탭 3개로 구성된 단일 그룹에서 MRU 활성화 및 일괄 닫기 명령을 테스트합니다.
 */
export const step17LayoutSchema: RedDokiaLayoutSchema = {
  id: 'mru-root',
  type: 'row',
  children: [
    {
      id: 'mru-group',
      centerStage: true,
      // [EN] Initial tab order with Pinned Hub first and Unsaved_C.ts marked dirty
      // [KO] 초기 탭 배열: 고정 탭(Pinned Hub)과 미저장 탭(Unsaved_C.ts) 포함
      views: [
        'mru-pinned',
        'mru-tab-a',
        'mru-tab-b',
        'mru-dirty-c',
        'mru-tab-d',
      ],
      activeView: 'mru-tab-b',
      weight: 100,
    },
  ],
};

import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-case floating comparison: Left (non-closable tab), Center (closable dirty tab), Right EdgeBar (multi-tab tool panels).
 * [KO] 좌(닫기 불가 탭) · 중(닫기 가능 미저장 탭) · 우(멀티 탭 에지바 패널) 3가지 플로팅 동작을 한 화면에서 비교하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Split contents into Non-Closable (left) and Closable (center) panels side by side
  // [KO] 본문을 좌(닫기 불가 탭) · 중(닫기 가능 탭) 2패널로 분할 배치
  contents: {
    children: [['non-closable-tab'], ['closable-tab']],
  },
  // [EN] Right EdgeBar with 2 tabs for testing single & multi-tab EdgeBar-origin floating
  // [KO] 단일·멀티 탭 에지바 출신 플로팅 및 복귀를 테스트할 우측 2탭 에지바 패널
  rightTopEdgeBar: {
    children: ['edgebar-panel', 'edgebar-panel-2'],
    size: 260,
  },
};

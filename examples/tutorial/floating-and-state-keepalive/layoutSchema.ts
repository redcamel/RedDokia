import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-case floating comparison: Left (non-closable tab), Center (closable tab), Right EdgeBar (tool panel).
 * [KO] 좌(닫기 불가 탭) · 중(닫기 가능 탭) · 우(에지바 패널) 3가지 플로팅 동작을 한 화면에서 비교하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Split contents into Non-Closable (left) and Closable (center) panels side by side
  // [KO] 본문을 좌(닫기 불가 탭) · 중(닫기 가능 탭) 2패널로 분할 배치
  contents: {
    children: [['non-closable-tab'], ['closable-tab']],
  },
  // [EN] Right EdgeBar tool panel for testing EdgeBar-origin floating & Dock Back to EdgeBar
  // [KO] 에지바 출신 플로팅(플랫 헤더 · 닫기 불가 · 에지바로 다시 도킹)을 테스트할 우측 에지바 패널
  rightTopEdgeBar: {
    children: ['edgebar-panel'],
    size: 260,
  },
};

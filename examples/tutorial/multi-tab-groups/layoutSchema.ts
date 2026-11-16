import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Standard IDE workspace (`leftTopEdgeBar`, `contents`, `rightTopEdgeBar`, `bottomLeftEdgeBar`) demonstrating multi-tab groups:
 * - Array shorthand: `contents: ['editor-a', 'editor-b']` stacks multiple tabs and activates the first tab.
 * - Object config: `bottomLeftEdgeBar: { children: ['console', 'problems'], activeViewId: 'problems', size: 170 }` selects a custom initial active tab.
 *
 * [KO] 표준 워크스페이스(`leftTopEdgeBar`, `contents`, `rightTopEdgeBar`, `bottomLeftEdgeBar`)와 멀티 탭 그룹 구성을 보여줍니다:
 * - 배열 축약형: `contents: ['editor-a', 'editor-b']`로 여러 탭을 한 그룹에 묶고 첫 번째 탭을 활성화합니다.
 * - 상세 객체형: `bottomLeftEdgeBar: { children: ['console', 'problems'], activeViewId: 'problems', size: 170 }`으로 초기 활성 탭(`activeViewId`)과 높이를 지정합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: { children: ['explorer'], size: 200 },
  contents: ['editor-a', 'editor-b'],
  rightTopEdgeBar: { children: ['inspector'], size: 220 },
  bottomLeftEdgeBar: {
    children: ['console', 'problems'],
    activeViewId: 'problems',
    size: 170,
  },
};

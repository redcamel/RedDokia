import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Multi-tab groups inside `contents` (`type` defaults to `'row'`):
 * [EN] - Single-tab shorthand: `['explorer']`
 * [EN] - Multi-tab array shorthand: `['editor-a', 'editor-b']` (activates the first tab by default)
 // [EN] Explicitly activate the 2nd tab ("problems") on mount
 // [KO] 그룹 초기 로드 시 두 번째 탭("problems")을 기본 활성화합니다
 * [EN] - Group object config: `{ children: ['console', 'problems'], activeViewId: 'problems' }`
 * [KO] `contents` 영역 안에서 멀티 탭 그룹을 구성하는 방법 (`type` 생략 시 기본값 `'row'`):
 * [KO] - 배열 축약형: `['editor-a', 'editor-b']`로 여러 탭을 한 그룹에 묶고 첫 번째 탭을 기본 활성화합니다.
 * [KO] - 그룹 객체형: `{ children: ['console', 'problems'], activeViewId: 'problems' }`로 초기 활성 탭을 직접 지정합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['explorer'],
      ['editor-a', 'editor-b'],
      {
        children: ['console', 'problems'],
        activeViewId: 'problems',
      },
    ],
  },
};

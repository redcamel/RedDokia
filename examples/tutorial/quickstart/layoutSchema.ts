import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Simplest workspace layout inside `contents`:
 * - 2-panel horizontal split (`type` defaults to `'row'`): `contents: { children: [['explorer'], ['preview']] }`
 * - Single unsplit tab group shorthand: `contents: ['explorer', 'preview']`
 *
 * [KO] `contents` 영역을 구성하는 가장 단순한 레이아웃:
 * - 2분할 수평 배치(`type` 생략 시 기본값 `'row'`): `contents: { children: [['explorer'], ['preview']] }`
 * - 분할 없는 단일 탭 그룹 최단 축약형: `contents: ['explorer', 'preview']`
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [['explorer'], ['preview']],
  },
};

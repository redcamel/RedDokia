import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 // [EN] Starts collapsed as an icon button on the EdgeBar rail
 // [KO] 초기에는 접힌 상태로 EdgeBar 아이콘 버튼만 표시됩니다
 * [EN] Pin `explorer` & `search` to `leftTopEdgeBar`, `git` to `leftBottomEdgeBar`, `inspector` to `rightTopEdgeBar` (starting collapsed into the right rail via `collapsed: true`), and `terminal` to `bottomLeftEdgeBar`.
 * [KO] 좌측 상단(`leftTopEdgeBar`)에 `explorer`·`search`를, 좌측 하단(`leftBottomEdgeBar`)에 `git`을, 우측 상단(`rightTopEdgeBar`)에 초기 접힘 상태(`collapsed: true`)의 `inspector`를, 하단 좌측(`bottomLeftEdgeBar`)에 `terminal`을 등록합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Upper-left outer EdgeBar rail slot
  // [KO] 좌측 상단 외곽 EdgeBar 레일 슬롯
  leftTopEdgeBar: ['explorer', 'search'],
  leftBottomEdgeBar: ['git'],
  rightTopEdgeBar: {
    children: ['inspector'],
    collapsed: true,
  },
  contents: ['editor'],
  // [EN] Bottom-left tool drawer pinned to the left EdgeBar
  // [KO] 좌측 EdgeBar 하단에 고정된 하단 좌측 도구 패널
  bottomLeftEdgeBar: {
    children: ['terminal'],
    size: 160,
  },
};

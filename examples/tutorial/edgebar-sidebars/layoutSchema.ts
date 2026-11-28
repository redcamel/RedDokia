import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Pin `explorer` & `search` to `leftTopEdgeBar`, `git` to `leftBottomEdgeBar`, `inspector` to `rightTopEdgeBar` (starting collapsed into the right rail via `collapsed: true`), and `terminal` to `bottomLeftEdgeBar`.
 * [KO] 좌측 상단(`leftTopEdgeBar`)에 `explorer`·`search`를, 좌측 하단(`leftBottomEdgeBar`)에 `git`을, 우측 상단(`rightTopEdgeBar`)에 초기 접힘 상태(`collapsed: true`)의 `inspector`를, 하단 좌측(`bottomLeftEdgeBar`)에 `terminal`을 등록합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Upper-left outer EdgeBar rail slot
  // [KO] 좌측 상단 외곽 EdgeBar 레일 슬롯
  leftTopEdgeBar: ['explorer', 'search'],
  // [EN] Lower-left outer EdgeBar rail slot
  // [KO] 좌측 하단 외곽 EdgeBar 레일 슬롯
  leftBottomEdgeBar: ['git'],
  // [EN] Upper-right EdgeBar slot starting folded (`collapsed: true`) into the right icon rail
  // [KO] 초기에는 접힌 상태(`collapsed: true`)로 우측 아이콘 레일에만 표시되는 패널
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

import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Workbench shell layout paired with `showTopBar`, `showStatusBar`, `renderTopBarRight`, and `renderStatusBarRight`.
 * [KO] 내장 상단바(`showTopBar`), 상태바(`showStatusBar`), 우측 커스텀 슬롯(`renderTopBarRight`, `renderStatusBarRight`)과 함께 사용하는 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: {
    children: ['workspace'],
    size: 220,
  },
  contents: ['editor'],
};

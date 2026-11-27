import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 // [EN] Blocks external tab drops, dragging out, and closing tabs in this group
 // [KO] 외부 탭 드롭·드래그 분리·닫기를 모두 차단하는 잠금 그룹
 // [EN] Hides the tab header bar for a chromeless viewport or canvas stage
 // [KO] 탭 헤더 바를 숨겨 순수 뷰포트·캔버스 영역만 표시합니다
 * [EN] Compares a normal editable group against a locked, chromeless preview group (`showHeader: false`, `locked: true`).
 * [KO] 일반 편집 그룹과 탭 바 숨김(`showHeader: false`)·드롭/닫기 잠금(`locked: true`)이 적용된 고정 프리뷰 그룹을 비교합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: [
      ['editable-doc'],
      {
        id: 'kiosk-preview',
        children: ['locked-preview'],
        size: 320,
        showHeader: false,
        locked: true,
      },
    ],
  },
};

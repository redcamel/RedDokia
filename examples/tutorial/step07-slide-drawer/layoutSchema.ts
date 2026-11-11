import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] 3-column layout where `left-top` and `right-top` open as Slide-Over Drawers above `centerStage` without causing layout shift.
 * [KO] 좌상단(`left-top`)과 우상단(`right-top`) 슬롯이 중앙 `centerStage`를 밀어내지 않고 오버레이 드로어(Slide-Over Drawer)로 열리는 3컬럼 스키마입니다.
 */
export const step07LayoutSchema: RedDokiaLayoutSchema = {
  id: 'drawer-root',
  type: 'row',
  children: [
    // [EN] Left Assets panel (`edgeSlot: 'left-top'`, 260px drawer width)
    // [KO] 좌측 에셋 브라우저 패널 (`edgeSlot: 'left-top'`, 드로어 폭 260px)
    {
      id: 'drawer-left',
      edgeSlot: 'left-top',
      views: ['drawer-assets'],
      size: 260,
    },
    // [EN] Primary viewport protected from reflow when drawers slide open/closed
    // [KO] 드로어 열림/닫힘 시에도 0px 리플로우로 크기가 고정 유지되는 중앙 뷰포트
    {
      id: 'drawer-center',
      centerStage: true,
      views: ['drawer-viewport'],
      weight: 1000,
    },
    // [EN] Right AI Copilot panel (`edgeSlot: 'right-top'`, 300px drawer width)
    // [KO] 우측 AI 코파일럿 패널 (`edgeSlot: 'right-top'`, 드로어 폭 300px)
    {
      id: 'drawer-right',
      edgeSlot: 'right-top',
      views: ['drawer-copilot'],
      size: 300,
    },
  ],
};

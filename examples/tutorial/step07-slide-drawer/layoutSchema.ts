import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] `{ left, center, right }` layout where `left` and `right` open as Slide-Over Drawers above `center` without shrinking it.
 * [KO] `left`와 `right` 영역이 중앙 `center` 화면 폭을 줄이지 않고 슬라이드 오버 드로어(서랍 패널)로 열리는 스키마입니다.
 */
export const step07LayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left Assets drawer (260px width)
  // [KO] 좌측 에셋 브라우저 드로어 (폭 260px)
  left: {
    views: ['drawer-assets'],
    size: 260,
  },

  // [EN] Main viewport (width stays 100% stable when drawers slide open/closed)
  // [KO] 드로어를 열고 닫아도 크기가 변하지 않는 중앙 뷰포트
  center: ['drawer-viewport'],

  // [EN] Right AI Copilot drawer (300px width)
  // [KO] 우측 AI 코파일럿 드로어 (폭 300px)
  right: {
    views: ['drawer-copilot'],
    size: 300,
  },
};

import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Default coding workspace layout using `{ contents, bottomLeftEdgeBar, rightTopEdgeBar }`.
 * [KO] `{ contents, bottomLeftEdgeBar, rightTopEdgeBar }` 선언으로 구성한 기본 코딩 워크스페이스 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  // [EN] Main code editor
  // [KO] 중앙 코드 에디터
  contents: ['editor'],

  // [EN] Bottom console output
  // [KO] 하단 콘솔 출력창
  bottomLeftEdgeBar: ['console'],

  // [EN] Right debugger sidebar
  // [KO] 우측 디버거 사이드바
  rightTopEdgeBar: ['debugger'],

  // [EN] Bottom status bar
  // [KO] 하단 상태바
  statusBar: true,
};

/**
 * [EN] Debug triage layout placing the debugger on the left with a 50:50 editor/console stack.
 * [KO] 디버거를 좌측에 넓게 배치하고 에디터와 콘솔을 상하 50:50으로 나눈 디버그 레이아웃 스키마입니다.
 */
export const debugLayoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: { children: ['debugger'], size: 380 },
  contents: { children: ['editor'], size: 500 },
  bottomLeftEdgeBar: { children: ['console'], size: 500 },
  statusBar: true,
};

/**
 * [EN] Deep focus layout collapsing peripheral panels into EdgeBars.
 * [KO] 주변 도구 패널을 모두 접어(`collapsed: true`) 중앙 에디터에 집중하는 포커스 레이아웃 스키마입니다.
 */
export const focusLayoutSchema: RedDokiaLayoutSchema = {
  contents: ['editor'],
  rightTopEdgeBar: { children: ['debugger'], size: 240, collapsed: true },
  bottomLeftEdgeBar: { children: ['console'], size: 180, collapsed: true },
  statusBar: true,
};

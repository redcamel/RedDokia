import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] AI Code IDE layout declared via the Unified Zone Schema (`{ left, center, bottom, right }`).
 * [KO] 통합 Zone 스키마(`{ left, center, bottom, right }`)로 선언한 AI 코드 에디터 워크벤치 레이아웃입니다.
 */
export const aiIdeLayoutSchema: RedDokiaLayoutSchema = {
  // [EN] Left: File Explorer (250px)
  // [KO] 좌측: 파일 탐색기 (250px)
  left: {
    views: ['file-tree'],
    size: 250,
    minSize: 190,
    maxSize: 400,
    snap: true,
  },

  // [EN] Center: Code Editor tabs
  // [KO] 중앙: 코드 에디터 탭 그룹
  center: {
    views: ['file-index-ts', 'file-readme-md'],
    activeViewId: 'file-index-ts',
    minSize: 380,
  },

  // [EN] Bottom: Terminal & Workspace Diagnostics
  // [KO] 하단: 터미널 및 워크스페이스 진단 패널
  bottom: {
    views: ['ide-terminal', 'ide-problems'],
    activeViewId: 'ide-terminal',
    minSize: 120,
    snap: true,
  },

  // [EN] Right: Slide-Over AI Copilot Chat (320px)
  // [KO] 우측: 슬라이드 오버 AI 코파일럿 챗 (320px)
  right: {
    views: ['ai-copilot-chat'],
    size: 320,
    minSize: 240,
    maxSize: 520,
    snap: true,
  },
};

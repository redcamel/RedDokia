/**
 * Main entry point for RedDokia (`reddokia`).
 * Automatically ensures core styles are injected and exports all public components, hooks, headless core utilities, themes, locales, and TypeScript definitions.
 * @ko RedDokia의 메인 패키지 엔트리 포인트(`reddokia`)입니다. 코어 스타일시트 자동 주입을 보장하며 모든 공개 UI 컴포넌트, 훅, 헤드리스 코어 유틸리티, 테마, 로케일 및 TypeScript 타입 정의를 내보냅니다.
 *
 * @packageDocumentation
 */

import './styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './styles/ensureRedDokiaStyles';

ensureRedDokiaStyles();

export {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles
} from './styles/ensureRedDokiaStyles';
export * from './types';
export * from './themes';
export * from './locales';
export * from './core';
export * from './hooks/useWorkbenchShortcuts';
export * from './hooks/useWorkbenchCommands';
export * from './hooks/useSashResizeHandlers';
export * from './hooks/useFloatingWindowHandlers';
export * from './hooks/useFloatingAndPopoutActions';
export * from './hooks/useDockDragSession';
export * from './hooks/useDrawerResizeHandlers';
export * from './components/ViewIcon';
export * from './components/WorkbenchTopBar';
export * from './components/WorkbenchEdgeBar';
export * from './components/WorkbenchStatusBar';
export * from './components/TabContextMenu';
export * from './components/CommandPaletteModal';
export * from './components/GridGroupView';
export * from './components/SashLayer';
export * from './components/DockCompassOverlay';
export * from './components/FloatingWindowLayer';
export * from './components/PopoutWindowPortal';
export * from './components/RedDokiaWorkbench';
export * from './components/RedDokiaGrid';


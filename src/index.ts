/**
 * Main package entry point for RedDokia (`reddokia`).
 * Automatically injects core scoped styles and exports React workspace components, controller types, themes, locales, and layout utilities.
 * @ko RedDokia(`reddokia`) 메인 패키지 엔트리 포인트입니다. 코어 스코프 스타일을 자동 적용하며 React 워크스페이스 컴포넌트, 컨트롤러 타입, 테마, 다국어 사전 및 레이아웃 유틸리티를 내보냅니다.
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


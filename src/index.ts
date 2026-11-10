import './styles/reddokia-lib.css';
import { ensureRedDokiaStyles } from './styles/ensureRedDokiaStyles';

// SPEC 94: 브라우저 환경에서 패키지 import 즉시 코어 .rd-* 스타일시트 자동 주입 (SSR 안전·중복 방지)
ensureRedDokiaStyles();

export {
  REDDOKIA_STYLE_ELEMENT_ID,
  ensureRedDokiaStyles
} from './styles/ensureRedDokiaStyles';
export * from './types';
export * from './themes';
export * from './locales';
export * from './core/treeOps';
export * from './core/snapshotSerializer';
export * from './core/geometrySolver';
export * from './core/hitTester';
export * from './core/sashResizeController';
export * from './core/layoutHistory';
export * from './core/responsiveCollapse';
export * from './core/tabScrollErgonomics';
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


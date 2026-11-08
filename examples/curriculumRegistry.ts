import React from 'react';
import type { StepSourceFiles } from './components/CodeInspectorDrawer';

import { GameStudioExample } from './scenarios/game-studio';
import studioLayoutRaw from './scenarios/game-studio/layout.ts?raw';
import studioViewsRaw from './scenarios/game-studio/views.ts?raw';
import studioIndexRaw from './scenarios/game-studio/index.tsx?raw';

import { Step01BasicRowColExample } from './scenarios/step01-basic-row-col';
import s01LayoutRaw from './scenarios/step01-basic-row-col/layout.ts?raw';
import s01ViewsRaw from './scenarios/step01-basic-row-col/views.tsx?raw';
import s01IndexRaw from './scenarios/step01-basic-row-col/index.tsx?raw';

import { Step02NestedAndCornerExample } from './scenarios/step02-nested-and-corner';
import s02LayoutRaw from './scenarios/step02-nested-and-corner/layout.ts?raw';
import s02ViewsRaw from './scenarios/step02-nested-and-corner/views.tsx?raw';
import s02IndexRaw from './scenarios/step02-nested-and-corner/index.tsx?raw';

import { Step03ConstraintsAndSnapExample } from './scenarios/step03-constraints-and-snap';
import s03LayoutRaw from './scenarios/step03-constraints-and-snap/layout.ts?raw';
import s03ViewsRaw from './scenarios/step03-constraints-and-snap/views.tsx?raw';
import s03IndexRaw from './scenarios/step03-constraints-and-snap/index.tsx?raw';

import { Step04CenterStageExample } from './scenarios/step04-center-stage';
import s04LayoutRaw from './scenarios/step04-center-stage/layout.ts?raw';
import s04ViewsRaw from './scenarios/step04-center-stage/views.tsx?raw';
import s04IndexRaw from './scenarios/step04-center-stage/index.tsx?raw';

import { Step05EdgeSlotsExample } from './scenarios/step05-edge-slots';
import s05LayoutRaw from './scenarios/step05-edge-slots/layout.ts?raw';
import s05ViewsRaw from './scenarios/step05-edge-slots/views.tsx?raw';
import s05IndexRaw from './scenarios/step05-edge-slots/index.tsx?raw';

import { Step06TabsAndGroupSwapExample } from './scenarios/step06-tabs-and-group-swap';
import s06LayoutRaw from './scenarios/step06-tabs-and-group-swap/layout.ts?raw';
import s06ViewsRaw from './scenarios/step06-tabs-and-group-swap/views.tsx?raw';
import s06IndexRaw from './scenarios/step06-tabs-and-group-swap/index.tsx?raw';

import { Step07PinnedAndClosableExample } from './scenarios/step07-pinned-and-closable';
import s07LayoutRaw from './scenarios/step07-pinned-and-closable/layout.ts?raw';
import s07ViewsRaw from './scenarios/step07-pinned-and-closable/views.tsx?raw';
import s07IndexRaw from './scenarios/step07-pinned-and-closable/index.tsx?raw';

import { Step08DirtyAndBadgeExample } from './scenarios/step08-dirty-and-badge';
import s08LayoutRaw from './scenarios/step08-dirty-and-badge/layout.ts?raw';
import s08ViewsRaw from './scenarios/step08-dirty-and-badge/views.tsx?raw';
import s08IndexRaw from './scenarios/step08-dirty-and-badge/index.tsx?raw';

import { Step09CloseGuardExample } from './scenarios/step09-close-guard';
import s09LayoutRaw from './scenarios/step09-close-guard/layout.ts?raw';
import s09ViewsRaw from './scenarios/step09-close-guard/views.tsx?raw';
import s09IndexRaw from './scenarios/step09-close-guard/index.tsx?raw';

import { Step10ZeroUnmountAndLazyExample } from './scenarios/step10-zero-unmount-and-lazy';
import s10LayoutRaw from './scenarios/step10-zero-unmount-and-lazy/layout.ts?raw';
import s10ViewsRaw from './scenarios/step10-zero-unmount-and-lazy/views.tsx?raw';
import s10IndexRaw from './scenarios/step10-zero-unmount-and-lazy/index.tsx?raw';

import { Step11DynamicViewsParamsExample } from './scenarios/step11-dynamic-views-params';
import s11LayoutRaw from './scenarios/step11-dynamic-views-params/layout.ts?raw';
import s11ViewsRaw from './scenarios/step11-dynamic-views-params/views.tsx?raw';
import s11IndexRaw from './scenarios/step11-dynamic-views-params/index.tsx?raw';

import { Step12FloatingWindowsExample } from './scenarios/step12-floating-windows';
import s12LayoutRaw from './scenarios/step12-floating-windows/layout.ts?raw';
import s12ViewsRaw from './scenarios/step12-floating-windows/views.tsx?raw';
import s12IndexRaw from './scenarios/step12-floating-windows/index.tsx?raw';

import { Step13PopoutWindowPortalExample } from './scenarios/step13-popout-window-portal';
import s13LayoutRaw from './scenarios/step13-popout-window-portal/layout.ts?raw';
import s13ViewsRaw from './scenarios/step13-popout-window-portal/views.tsx?raw';
import s13IndexRaw from './scenarios/step13-popout-window-portal/index.tsx?raw';

import { Step14HeaderAndContextMenuExample } from './scenarios/step14-header-and-context-menu';
import s14LayoutRaw from './scenarios/step14-header-and-context-menu/layout.ts?raw';
import s14ViewsRaw from './scenarios/step14-header-and-context-menu/views.tsx?raw';
import s14IndexRaw from './scenarios/step14-header-and-context-menu/index.tsx?raw';

import { Step15CssThemesAndShellExample } from './scenarios/step15-css-themes-and-shell';
import s15LayoutRaw from './scenarios/step15-css-themes-and-shell/layout.ts?raw';
import s15ViewsRaw from './scenarios/step15-css-themes-and-shell/views.tsx?raw';
import s15IndexRaw from './scenarios/step15-css-themes-and-shell/index.tsx?raw';

import { Step16ResizeA11yAndSnapshotExample } from './scenarios/step16-resize-a11y-and-snapshot';
import s16LayoutRaw from './scenarios/step16-resize-a11y-and-snapshot/layout.ts?raw';
import s16ViewsRaw from './scenarios/step16-resize-a11y-and-snapshot/views.tsx?raw';
import s16IndexRaw from './scenarios/step16-resize-a11y-and-snapshot/index.tsx?raw';

export type TrackId = 'showcase' | 'track1' | 'track2' | 'track3' | 'track4';

export interface CurriculumStepItem {
  id: string;
  trackId: TrackId;
  stepBadge: string;
  shortTitle: string;
  fullTitle: string;
  atomicFeature: string;
  keywords: string[];
  Component: React.ComponentType;
  files: StepSourceFiles;
}

export interface CurriculumTrackMeta {
  id: TrackId;
  title: string;
  subtitle: string;
}

export const CURRICULUM_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'showcase',
    title: 'Featured Showcase',
    subtitle: '통합 프로덕션 IDE 쇼케이스'
  },
  {
    id: 'track1',
    title: 'Track 1 · 레이아웃 & 분할 기초',
    subtitle: 'row/col · 중첩 코너 · 제약 · CenterStage · EdgeSlot'
  },
  {
    id: 'track2',
    title: 'Track 2 · 탭 & 그룹 인터랙션',
    subtitle: '다중 탭 · 그룹 스왑 · 고정 탭 · dirty/배지 · 닫기 가드'
  },
  {
    id: 'track3',
    title: 'Track 3 · 생명주기 · 윈도우 · 런타임',
    subtitle: 'Zero-Unmount/Lazy · 동적 뷰 · 플로팅 · 멀티모니터 팝아웃'
  },
  {
    id: 'track4',
    title: 'Track 4 · 확장 · 테마 · 접근성 · 스냅샷',
    subtitle: '헤더/메뉴 슬롯 · CSS 테마 · 키보드 A11y · JSON 직렬화'
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = [
  {
    id: 'game-studio',
    trackId: 'showcase',
    stepBadge: 'STUDIO',
    shortTitle: '3D Game & Shader Studio',
    fullTitle: 'Showcase · 3D Game & Shader Studio (Production IDE)',
    atomicFeature: 'Full IDE Integration',
    keywords: ['showcase', 'studio', '3d', 'shader', 'ide'],
    Component: GameStudioExample,
    files: {
      layoutTs: studioLayoutRaw,
      viewsTsx: studioViewsRaw,
      indexTsx: studioIndexRaw
    }
  },
  {
    id: 'step01-basic-row-col',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    shortTitle: '기초 2분할 (row / col)',
    fullTitle: 'Step 01 · 기초 2분할 (row / col) & 미니멀 쉘',
    atomicFeature: "type: 'row' | 'col'",
    keywords: ['row', 'col', 'split', 'basic', 'minimal', '분할'],
    Component: Step01BasicRowColExample,
    files: {
      layoutTs: s01LayoutRaw,
      viewsTsx: s01ViewsRaw,
      indexTsx: s01IndexRaw
    }
  },
  {
    id: 'step02-nested-and-corner',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    shortTitle: '중첩 그리드 & 2D 십자(+) 코너',
    fullTitle: 'Step 02 · 중첩 그리드(2×2) & 2D 십자(+) 코너 동시 리사이즈',
    atomicFeature: 'Nested Grid & 2D Corner Sash',
    keywords: ['nested', 'quad', 'corner', 'sash', 'root-edge', '중첩', '코너'],
    Component: Step02NestedAndCornerExample,
    files: {
      layoutTs: s02LayoutRaw,
      viewsTsx: s02ViewsRaw,
      indexTsx: s02IndexRaw
    }
  },
  {
    id: 'step03-constraints-and-snap',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    shortTitle: '크기 제약 & 스냅 접기',
    fullTitle: 'Step 03 · 2-Pass 크기 제약(minSize/maxSize) & Cascade Push & Snap',
    atomicFeature: 'minSize · maxSize · snap',
    keywords: ['minsize', 'maxsize', 'snap', 'cascade', 'constraint', '제약', '스냅'],
    Component: Step03ConstraintsAndSnapExample,
    files: {
      layoutTs: s03LayoutRaw,
      viewsTsx: s03ViewsRaw,
      indexTsx: s03IndexRaw
    }
  },
  {
    id: 'step04-center-stage',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    shortTitle: '보호된 CenterStage 영역',
    fullTitle: 'Step 04 · 보호된 메인 작업 영역 (centerStage: true 불변성)',
    atomicFeature: 'centerStage: true',
    keywords: ['centerstage', 'keep', 'prune', 'empty', '보호'],
    Component: Step04CenterStageExample,
    files: {
      layoutTs: s04LayoutRaw,
      viewsTsx: s04ViewsRaw,
      indexTsx: s04IndexRaw
    }
  },
  {
    id: 'step05-edge-slots',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    shortTitle: '5-Corner 엣지 슬롯 독',
    fullTitle: 'Step 05 · 5-Corner EdgeSlot 사이드바 & 하단 독 매핑',
    atomicFeature: 'edgeSlot (5 Corners)',
    keywords: ['edgeslot', 'sidebar', 'bottom', 'left-top', 'right-top', '사이드바'],
    Component: Step05EdgeSlotsExample,
    files: {
      layoutTs: s05LayoutRaw,
      viewsTsx: s05ViewsRaw,
      indexTsx: s05IndexRaw
    }
  },
  {
    id: 'step06-tabs-and-group-swap',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    shortTitle: '다중 탭 & 그룹 통째 스왑',
    fullTitle: 'Step 06 · 다중 탭 드래그, 5-Zone HUD & 그룹 통째 1:1 스왑',
    atomicFeature: 'swapGroups & 5-Zone HUD',
    keywords: ['tabs', 'swap', 'group', 'drag', 'hud', '스왑', '탭'],
    Component: Step06TabsAndGroupSwapExample,
    files: {
      layoutTs: s06LayoutRaw,
      viewsTsx: s06ViewsRaw,
      indexTsx: s06IndexRaw
    }
  },
  {
    id: 'step07-pinned-and-closable',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    shortTitle: '고정 탭(pinned) & 닫기 제어',
    fullTitle: 'Step 07 · 고정 탭(pinned: true) 좌측 격리 & 닫기 방지(closable)',
    atomicFeature: 'pinned · closable · togglePinView',
    keywords: ['pin', 'pinned', 'closable', 'lock', '고정'],
    Component: Step07PinnedAndClosableExample,
    files: {
      layoutTs: s07LayoutRaw,
      viewsTsx: s07ViewsRaw,
      indexTsx: s07IndexRaw
    }
  },
  {
    id: 'step08-dirty-and-badge',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    shortTitle: '미저장 점(dirty) & 배지',
    fullTitle: 'Step 08 · 미저장 표시자(dirty ●), 알림 배지(badge) & 실시간 패치',
    atomicFeature: 'dirty · badge · updateViewMetadata',
    keywords: ['dirty', 'badge', 'metadata', 'unsaved', '배지'],
    Component: Step08DirtyAndBadgeExample,
    files: {
      layoutTs: s08LayoutRaw,
      viewsTsx: s08ViewsRaw,
      indexTsx: s08IndexRaw
    }
  },
  {
    id: 'step09-close-guard',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    shortTitle: '비동기 닫기 가드 (Promise)',
    fullTitle: 'Step 09 · 비동기 탭 닫기 인터셉터 (onBeforeCloseView)',
    atomicFeature: 'onBeforeCloseView',
    keywords: ['close', 'guard', 'promise', 'modal', 'beforeclose', '닫기'],
    Component: Step09CloseGuardExample,
    files: {
      layoutTs: s09LayoutRaw,
      viewsTsx: s09ViewsRaw,
      indexTsx: s09IndexRaw
    }
  },
  {
    id: 'step10-zero-unmount-and-lazy',
    trackId: 'track3',
    stepBadge: 'STEP 10',
    shortTitle: 'Zero-Unmount & Lazy Mount',
    fullTitle: 'Step 10 · Zero-Unmount 포털 & Smart Lazy Mount (SPEC 12 증명)',
    atomicFeature: 'Zero-Unmount & eagerMount',
    keywords: ['zero-unmount', 'lazy', 'eagermount', 'portal', 'keep-alive', '포털'],
    Component: Step10ZeroUnmountAndLazyExample,
    files: {
      layoutTs: s10LayoutRaw,
      viewsTsx: s10ViewsRaw,
      indexTsx: s10IndexRaw
    }
  },
  {
    id: 'step11-dynamic-views-params',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    shortTitle: '동적 뷰 무제한 생성 & params',
    fullTitle: 'Step 11 · 런타임 동적 탭 무제한 생성 (registerView & params)',
    atomicFeature: 'registerView & ctx.params',
    keywords: ['dynamic', 'registerview', 'params', 'spawn', '동적'],
    Component: Step11DynamicViewsParamsExample,
    files: {
      layoutTs: s11LayoutRaw,
      viewsTsx: s11ViewsRaw,
      indexTsx: s11IndexRaw
    }
  },
  {
    id: 'step12-floating-windows',
    trackId: 'track3',
    stepBadge: 'STEP 12',
    shortTitle: '플로팅 창 (8방향 & 탭 병합)',
    fullTitle: 'Step 12 · 플로팅 윈도우 (floatView · 8방향 리사이즈 · 다중 탭 병합)',
    atomicFeature: 'floatView & 8-Way Resize',
    keywords: ['float', 'floating', 'window', '8-way', 'merge', '플로팅'],
    Component: Step12FloatingWindowsExample,
    files: {
      layoutTs: s12LayoutRaw,
      viewsTsx: s12ViewsRaw,
      indexTsx: s12IndexRaw
    }
  },
  {
    id: 'step13-popout-window-portal',
    trackId: 'track3',
    stepBadge: 'STEP 13',
    shortTitle: '멀티 모니터 네이티브 팝아웃',
    fullTitle: 'Step 13 · 멀티 모니터 브라우저 네이티브 팝아웃 포털 (window.open)',
    atomicFeature: 'popoutView (Multi-Monitor)',
    keywords: ['popout', 'window.open', 'multi-monitor', 'portal', '팝아웃', '모니터'],
    Component: Step13PopoutWindowPortalExample,
    files: {
      layoutTs: s13LayoutRaw,
      viewsTsx: s13ViewsRaw,
      indexTsx: s13IndexRaw
    }
  },
  {
    id: 'step14-header-and-context-menu',
    trackId: 'track4',
    stepBadge: 'STEP 14',
    shortTitle: '그룹 헤더 슬롯 & 우클릭 확장',
    fullTitle: 'Step 14 · 그룹 헤더 액션 슬롯 & 탭 우클릭 컨텍스트 메뉴 확장',
    atomicFeature: 'renderGroupHeaderActions & ContextMenu',
    keywords: ['header', 'contextmenu', 'action', 'slot', '우클릭', '헤더'],
    Component: Step14HeaderAndContextMenuExample,
    files: {
      layoutTs: s14LayoutRaw,
      viewsTsx: s14ViewsRaw,
      indexTsx: s14IndexRaw
    }
  },
  {
    id: 'step15-css-themes-and-shell',
    trackId: 'track4',
    stepBadge: 'STEP 15',
    shortTitle: 'CSS-First 테마 & 쉘 슬롯',
    fullTitle: 'Step 15 · CSS-First 테마 아키텍처 (themes.css & --rd-*) & 쉘 슬롯',
    atomicFeature: '[data-reddokia-theme] & --rd-*',
    keywords: ['theme', 'css', 'dark', 'light', 'islands', 'darcula', '테마'],
    Component: Step15CssThemesAndShellExample,
    files: {
      layoutTs: s15LayoutRaw,
      viewsTsx: s15ViewsRaw,
      indexTsx: s15IndexRaw
    }
  },
  {
    id: 'step16-resize-a11y-and-snapshot',
    trackId: 'track4',
    stepBadge: 'STEP 16',
    shortTitle: 'onViewResize · 키보드 · JSON',
    fullTitle: 'Step 16 · 120fps onViewResize, WAI-ARIA 키보드 접근성 & 스냅샷 JSON',
    atomicFeature: 'onViewResize · Keyboard A11y · Snapshot',
    keywords: ['resize', 'a11y', 'keyboard', 'snapshot', 'json', 'export', 'import', '직렬화'],
    Component: Step16ResizeA11yAndSnapshotExample,
    files: {
      layoutTs: s16LayoutRaw,
      viewsTsx: s16ViewsRaw,
      indexTsx: s16IndexRaw
    }
  }
];

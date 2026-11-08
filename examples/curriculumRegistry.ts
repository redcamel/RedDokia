import React from 'react';
import type { StepSourceFiles } from './components/CodeInspectorDrawer';

import { ShowcaseWebGpuStudioExample } from './scenarios/showcase-webgpu-studio';
import webgpuLayoutRaw from './scenarios/showcase-webgpu-studio/layout.ts?raw';
import webgpuViewsRaw from './scenarios/showcase-webgpu-studio/views.tsx?raw';
import webgpuIndexRaw from './scenarios/showcase-webgpu-studio/index.tsx?raw';

import { ShowcaseAiIdeExample } from './scenarios/showcase-ai-ide';
import aiIdeLayoutRaw from './scenarios/showcase-ai-ide/layout.ts?raw';
import aiIdeViewsRaw from './scenarios/showcase-ai-ide/views.tsx?raw';
import aiIdeIndexRaw from './scenarios/showcase-ai-ide/index.tsx?raw';

import { Step01BasicSplitExample } from './scenarios/step01-basic-split';
import s01LayoutRaw from './scenarios/step01-basic-split/layout.ts?raw';
import s01ViewsRaw from './scenarios/step01-basic-split/views.tsx?raw';
import s01IndexRaw from './scenarios/step01-basic-split/index.tsx?raw';

import { Step02NestedCornerExample } from './scenarios/step02-nested-corner';
import s02LayoutRaw from './scenarios/step02-nested-corner/layout.ts?raw';
import s02ViewsRaw from './scenarios/step02-nested-corner/views.tsx?raw';
import s02IndexRaw from './scenarios/step02-nested-corner/index.tsx?raw';

import { Step03ConstraintsSnapExample } from './scenarios/step03-constraints-snap';
import s03LayoutRaw from './scenarios/step03-constraints-snap/layout.ts?raw';
import s03ViewsRaw from './scenarios/step03-constraints-snap/views.tsx?raw';
import s03IndexRaw from './scenarios/step03-constraints-snap/index.tsx?raw';

import { Step04CenterStageExample } from './scenarios/step04-center-stage';
import s04LayoutRaw from './scenarios/step04-center-stage/layout.ts?raw';
import s04ViewsRaw from './scenarios/step04-center-stage/views.tsx?raw';
import s04IndexRaw from './scenarios/step04-center-stage/index.tsx?raw';

import { Step05EdgeSlotsExample } from './scenarios/step05-edge-slots';
import s05LayoutRaw from './scenarios/step05-edge-slots/layout.ts?raw';
import s05ViewsRaw from './scenarios/step05-edge-slots/views.tsx?raw';
import s05IndexRaw from './scenarios/step05-edge-slots/index.tsx?raw';

import { Step06CompassDockingExample } from './scenarios/step06-compass-docking';
import s06LayoutRaw from './scenarios/step06-compass-docking/layout.ts?raw';
import s06ViewsRaw from './scenarios/step06-compass-docking/views.tsx?raw';
import s06IndexRaw from './scenarios/step06-compass-docking/index.tsx?raw';

import { Step07PreviewRenameExample } from './scenarios/step07-preview-rename';
import s07LayoutRaw from './scenarios/step07-preview-rename/layout.ts?raw';
import s07ViewsRaw from './scenarios/step07-preview-rename/views.tsx?raw';
import s07IndexRaw from './scenarios/step07-preview-rename/index.tsx?raw';

import { Step08PinnedTabsExample } from './scenarios/step08-pinned-tabs';
import s08LayoutRaw from './scenarios/step08-pinned-tabs/layout.ts?raw';
import s08ViewsRaw from './scenarios/step08-pinned-tabs/views.tsx?raw';
import s08IndexRaw from './scenarios/step08-pinned-tabs/index.tsx?raw';

import { Step09DirtyBadgeExample } from './scenarios/step09-dirty-badge';
import s09LayoutRaw from './scenarios/step09-dirty-badge/layout.ts?raw';
import s09ViewsRaw from './scenarios/step09-dirty-badge/views.tsx?raw';
import s09IndexRaw from './scenarios/step09-dirty-badge/index.tsx?raw';

import { Step10CloseGuardExample } from './scenarios/step10-close-guard';
import s10LayoutRaw from './scenarios/step10-close-guard/layout.ts?raw';
import s10ViewsRaw from './scenarios/step10-close-guard/views.tsx?raw';
import s10IndexRaw from './scenarios/step10-close-guard/index.tsx?raw';

import { Step11CustomTabExample } from './scenarios/step11-custom-tab';
import s11LayoutRaw from './scenarios/step11-custom-tab/layout.ts?raw';
import s11ViewsRaw from './scenarios/step11-custom-tab/views.tsx?raw';
import s11IndexRaw from './scenarios/step11-custom-tab/index.tsx?raw';

import { Step12ZeroUnmountExample } from './scenarios/step12-zero-unmount';
import s12LayoutRaw from './scenarios/step12-zero-unmount/layout.ts?raw';
import s12ViewsRaw from './scenarios/step12-zero-unmount/views.tsx?raw';
import s12IndexRaw from './scenarios/step12-zero-unmount/index.tsx?raw';

import { Step13DynamicViewsExample } from './scenarios/step13-dynamic-views';
import s13LayoutRaw from './scenarios/step13-dynamic-views/layout.ts?raw';
import s13ViewsRaw from './scenarios/step13-dynamic-views/views.tsx?raw';
import s13IndexRaw from './scenarios/step13-dynamic-views/index.tsx?raw';

import { Step14TearOffFloatExample } from './scenarios/step14-tear-off-float';
import s14LayoutRaw from './scenarios/step14-tear-off-float/layout.ts?raw';
import s14ViewsRaw from './scenarios/step14-tear-off-float/views.tsx?raw';
import s14IndexRaw from './scenarios/step14-tear-off-float/index.tsx?raw';

import { Step15PopoutPortalExample } from './scenarios/step15-popout-portal';
import s15LayoutRaw from './scenarios/step15-popout-portal/layout.ts?raw';
import s15ViewsRaw from './scenarios/step15-popout-portal/views.tsx?raw';
import s15IndexRaw from './scenarios/step15-popout-portal/index.tsx?raw';

import { Step16SlideDrawerExample } from './scenarios/step16-slide-drawer';
import s16LayoutRaw from './scenarios/step16-slide-drawer/layout.ts?raw';
import s16ViewsRaw from './scenarios/step16-slide-drawer/views.tsx?raw';
import s16IndexRaw from './scenarios/step16-slide-drawer/index.tsx?raw';

import { Step17ResponsiveCollapseExample } from './scenarios/step17-responsive-collapse';
import s17LayoutRaw from './scenarios/step17-responsive-collapse/layout.ts?raw';
import s17ViewsRaw from './scenarios/step17-responsive-collapse/views.tsx?raw';
import s17IndexRaw from './scenarios/step17-responsive-collapse/index.tsx?raw';

import { Step18TimeMachineExample } from './scenarios/step18-time-machine';
import s18LayoutRaw from './scenarios/step18-time-machine/layout.ts?raw';
import s18ViewsRaw from './scenarios/step18-time-machine/views.tsx?raw';
import s18IndexRaw from './scenarios/step18-time-machine/index.tsx?raw';

import { Step19CssThemesExample } from './scenarios/step19-css-themes';
import s19LayoutRaw from './scenarios/step19-css-themes/layout.ts?raw';
import s19ViewsRaw from './scenarios/step19-css-themes/views.tsx?raw';
import s19IndexRaw from './scenarios/step19-css-themes/index.tsx?raw';

import { Step20ResizeSnapshotExample } from './scenarios/step20-resize-snapshot';
import s20LayoutRaw from './scenarios/step20-resize-snapshot/layout.ts?raw';
import s20ViewsRaw from './scenarios/step20-resize-snapshot/views.tsx?raw';
import s20IndexRaw from './scenarios/step20-resize-snapshot/index.tsx?raw';

export type TrackId = 'showcase' | 'track1' | 'track2' | 'track3' | 'track4';

export interface CurriculumStepItem {
  id: string;
  trackId: TrackId;
  stepBadge: string;
  specBadge: string;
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
    title: 'Featured Showcases (2)',
    subtitle: 'WebGPU 3D 스튜디오 & 차세대 AI Code IDE'
  },
  {
    id: 'track1',
    title: 'Track 1 · 레이아웃 & 분할 기초 (Step 01~05)',
    subtitle: '기초 분할 · 2D 코너(+) · 크기 제약 · CenterStage · EdgeSlot'
  },
  {
    id: 'track2',
    title: 'Track 2 · 도킹 & 탭 라이프사이클 (Step 06~11)',
    subtitle: '5-Zone 나침반 · 프리뷰/F2 · 고정 · 미저장/배지 · 닫기가드 · renderTab'
  },
  {
    id: 'track3',
    title: 'Track 3 · 포털 · 플로팅 · 팝아웃 (Step 12~15)',
    subtitle: 'Zero-Unmount/Lazy · 동적 뷰 · Tear-Off 플로팅 · 멀티모니터 팝아웃'
  },
  {
    id: 'track4',
    title: 'Track 4 · 드로어 · 타임머신 · 테마 (Step 16~20)',
    subtitle: 'Slide-Over 드로어 · 반응형 축소 · Alt+Z 타임머신 · CSS 테마 · 스냅샷'
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = [
  {
    id: 'showcase-webgpu-studio',
    trackId: 'showcase',
    stepBadge: 'STUDIO 3D',
    specBadge: 'SPEC 01~37',
    shortTitle: 'WebGPU 3D & Shader Studio',
    fullTitle: 'Showcase 1 · WebGPU 3D Engine & Shader Studio (Zero-Unmount)',
    atomicFeature: '60fps Canvas · Slide-Over Drawer · Tear-Off Float',
    keywords: ['showcase', 'webgpu', '3d', 'studio', 'shader', 'drawer', 'float'],
    Component: ShowcaseWebGpuStudioExample,
    files: {
      layoutTs: webgpuLayoutRaw,
      viewsTsx: webgpuViewsRaw,
      indexTsx: webgpuIndexRaw
    }
  },
  {
    id: 'showcase-ai-ide',
    trackId: 'showcase',
    stepBadge: 'AI IDE',
    specBadge: 'SPEC 26~37',
    shortTitle: 'Next-Gen AI Code IDE',
    fullTitle: 'Showcase 2 · Next-Gen AI Code IDE (Preview · Rename · AI Drawer)',
    atomicFeature: 'Preview Tab · F2 Rename · renderTab · Alt+Z Undo',
    keywords: ['showcase', 'ai', 'ide', 'preview', 'rename', 'f2', 'copilot', 'undo'],
    Component: ShowcaseAiIdeExample,
    files: {
      layoutTs: aiIdeLayoutRaw,
      viewsTsx: aiIdeViewsRaw,
      indexTsx: aiIdeIndexRaw
    }
  },
  {
    id: 'step01-basic-split',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    specBadge: 'SPEC 01·26',
    shortTitle: '기초 2분할 (row / col)',
    fullTitle: 'Step 01 · 기초 2분할 (row / col) & Sash 더블클릭 균등 분할',
    atomicFeature: "type: 'row' | 'col' · Equalize",
    keywords: ['row', 'col', 'basic', 'split', 'equalize', '분할'],
    Component: Step01BasicSplitExample,
    files: {
      layoutTs: s01LayoutRaw,
      viewsTsx: s01ViewsRaw,
      indexTsx: s01IndexRaw
    }
  },
  {
    id: 'step02-nested-corner',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    specBadge: 'SPEC 02',
    shortTitle: '중첩 그리드 & 2D 십자(+) 코너',
    fullTitle: 'Step 02 · 2×2 중첩 그리드 & 2D 십자(+) 코너 동시 리사이즈',
    atomicFeature: 'Nested Grid · 2D Corner Sash (+)',
    keywords: ['nested', 'quad', 'corner', 'sash', '중첩', '코너'],
    Component: Step02NestedCornerExample,
    files: {
      layoutTs: s02LayoutRaw,
      viewsTsx: s02ViewsRaw,
      indexTsx: s02IndexRaw
    }
  },
  {
    id: 'step03-constraints-snap',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    specBadge: 'SPEC 03',
    shortTitle: '크기 제약 & 스냅 접기',
    fullTitle: 'Step 03 · 2-Pass 크기 제약 (minSize/maxSize) & 스냅 폴딩 (snap)',
    atomicFeature: 'minSize · maxSize · snap: true',
    keywords: ['minsize', 'maxsize', 'snap', 'constraint', '제약', '스냅'],
    Component: Step03ConstraintsSnapExample,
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
    specBadge: 'SPEC 04',
    shortTitle: '보호된 CenterStage 불변성',
    fullTitle: 'Step 04 · 보호된 메인 작업 영역 (centerStage: true) & Auto-Prune',
    atomicFeature: 'centerStage: true · Auto-Prune',
    keywords: ['centerstage', 'prune', 'empty', '보호', '스테이지'],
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
    specBadge: 'SPEC 05',
    shortTitle: '5-Corner 엣지 슬롯 독',
    fullTitle: 'Step 05 · 5-Corner EdgeSlot 사이드바 & 하단 독 자동 매핑',
    atomicFeature: 'edgeSlot (5 Corners)',
    keywords: ['edgeslot', 'sidebar', 'bottom', '사이드바', '슬롯'],
    Component: Step05EdgeSlotsExample,
    files: {
      layoutTs: s05LayoutRaw,
      viewsTsx: s05ViewsRaw,
      indexTsx: s05IndexRaw
    }
  },
  {
    id: 'step06-compass-docking',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    specBadge: 'SPEC 07·08·32',
    shortTitle: '5-Zone 도킹 나침반 & 탭 핀',
    fullTitle: 'Step 06 · Visual 5-Zone 도킹 나침반 HUD · 탭 삽입 핀 · 그룹 스왑',
    atomicFeature: 'DockCompassOverlay · Tab Pin · swapGroups',
    keywords: ['compass', 'hud', 'pin', 'swap', 'drag', '나침반', '스왑'],
    Component: Step06CompassDockingExample,
    files: {
      layoutTs: s06LayoutRaw,
      viewsTsx: s06ViewsRaw,
      indexTsx: s06IndexRaw
    }
  },
  {
    id: 'step07-preview-rename',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    specBadge: 'SPEC 33',
    shortTitle: '이탤릭 프리뷰 탭 & F2 이름변경',
    fullTitle: 'Step 07 · 이탤릭 프리뷰 탭(preview: true) 승격 & F2 인라인 이름 변경',
    atomicFeature: 'preview · promotePreviewView · renamable',
    keywords: ['preview', 'italic', 'promote', 'rename', 'f2', '프리뷰', '이름변경'],
    Component: Step07PreviewRenameExample,
    files: {
      layoutTs: s07LayoutRaw,
      viewsTsx: s07ViewsRaw,
      indexTsx: s07IndexRaw
    }
  },
  {
    id: 'step08-pinned-tabs',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    specBadge: 'SPEC 09·26',
    shortTitle: '고정 탭(pinned) & 휠 스크롤',
    fullTitle: 'Step 08 · 고정 탭(pinned: true) 좌측 격리 & 탭 오버플로우 휠 스크롤',
    atomicFeature: 'pinned · togglePinView · Wheel Scroll',
    keywords: ['pinned', 'pin', 'closable', 'scroll', '고정'],
    Component: Step08PinnedTabsExample,
    files: {
      layoutTs: s08LayoutRaw,
      viewsTsx: s08ViewsRaw,
      indexTsx: s08IndexRaw
    }
  },
  {
    id: 'step09-dirty-badge',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    specBadge: 'SPEC 10',
    shortTitle: '미저장 점(dirty) & 알림 배지',
    fullTitle: 'Step 09 · 미저장 표시자(dirty ●) · 알림 배지(badge) & 실시간 패치',
    atomicFeature: 'dirty · badge · setViewDirty · updateView',
    keywords: ['dirty', 'badge', 'unsaved', 'updateview', '미저장', '배지'],
    Component: Step09DirtyBadgeExample,
    files: {
      layoutTs: s09LayoutRaw,
      viewsTsx: s09ViewsRaw,
      indexTsx: s09IndexRaw
    }
  },
  {
    id: 'step10-close-guard',
    trackId: 'track2',
    stepBadge: 'STEP 10',
    specBadge: 'SPEC 11',
    shortTitle: '비동기 닫기 가드 (Promise)',
    fullTitle: 'Step 10 · 비동기 탭 닫기 인터셉터 (onBeforeCloseView Promise)',
    atomicFeature: 'onBeforeCloseView -> Promise<boolean>',
    keywords: ['close', 'guard', 'promise', 'modal', '닫기', '가드'],
    Component: Step10CloseGuardExample,
    files: {
      layoutTs: s10LayoutRaw,
      viewsTsx: s10ViewsRaw,
      indexTsx: s10IndexRaw
    }
  },
  {
    id: 'step11-custom-tab',
    trackId: 'track2',
    stepBadge: 'STEP 11',
    specBadge: 'SPEC 18·19·33',
    shortTitle: 'renderTab 커스텀 탭 & 헤더 슬롯',
    fullTitle: 'Step 11 · 커스텀 탭 렌더러(renderTab) · 그룹 헤더 액션 · 우클릭 메뉴',
    atomicFeature: 'renderTab · renderGroupHeaderActions',
    keywords: ['rendertab', 'custom', 'header', 'contextmenu', '커스텀탭', '우클릭'],
    Component: Step11CustomTabExample,
    files: {
      layoutTs: s11LayoutRaw,
      viewsTsx: s11ViewsRaw,
      indexTsx: s11IndexRaw
    }
  },
  {
    id: 'step12-zero-unmount',
    trackId: 'track3',
    stepBadge: 'STEP 12',
    specBadge: 'SPEC 12',
    shortTitle: 'Zero-Unmount 포털 & Lazy Mount',
    fullTitle: 'Step 12 · Zero-Unmount 포털 Keep-Alive & Smart Lazy Mount (eagerMount)',
    atomicFeature: 'Zero-Unmount Keep-Alive · eagerMount',
    keywords: ['zero-unmount', 'portal', 'lazy', 'eagermount', 'keep-alive', '포털'],
    Component: Step12ZeroUnmountExample,
    files: {
      layoutTs: s12LayoutRaw,
      viewsTsx: s12ViewsRaw,
      indexTsx: s12IndexRaw
    }
  },
  {
    id: 'step13-dynamic-views',
    trackId: 'track3',
    stepBadge: 'STEP 13',
    specBadge: 'SPEC 13',
    shortTitle: '동적 뷰 무제한 생성 & params',
    fullTitle: 'Step 13 · 런타임 무제한 동적 뷰 생성 (templateId · registerView · params)',
    atomicFeature: 'openView(id, { templateId, params })',
    keywords: ['dynamic', 'params', 'templateid', 'registerview', '동적'],
    Component: Step13DynamicViewsExample,
    files: {
      layoutTs: s13LayoutRaw,
      viewsTsx: s13ViewsRaw,
      indexTsx: s13IndexRaw
    }
  },
  {
    id: 'step14-tear-off-float',
    trackId: 'track3',
    stepBadge: 'STEP 14',
    specBadge: 'SPEC 14·36',
    shortTitle: 'Tear-Off 플로팅 (Alt 스냅 우회)',
    fullTitle: 'Step 14 · Tear-Off 드래그 플로팅(Alt 스냅 우회 & 외부 드롭) · 8방향 리사이즈',
    atomicFeature: "'tear-off-float' · Alt Bypass · floatView",
    keywords: ['tear-off', 'alt', 'float', 'floating', '8-way', '플로팅'],
    Component: Step14TearOffFloatExample,
    files: {
      layoutTs: s14LayoutRaw,
      viewsTsx: s14ViewsRaw,
      indexTsx: s14IndexRaw
    }
  },
  {
    id: 'step15-popout-portal',
    trackId: 'track3',
    stepBadge: 'STEP 15',
    specBadge: 'SPEC 15',
    shortTitle: '멀티 모니터 네이티브 팝아웃',
    fullTitle: 'Step 15 · 멀티 모니터 네이티브 OS 브라우저 창 팝아웃 (window.open 포털)',
    atomicFeature: 'popoutView · Auto-Recall',
    keywords: ['popout', 'window.open', 'multi-monitor', '모니터', '팝아웃'],
    Component: Step15PopoutPortalExample,
    files: {
      layoutTs: s15LayoutRaw,
      viewsTsx: s15ViewsRaw,
      indexTsx: s15IndexRaw
    }
  },
  {
    id: 'step16-slide-drawer',
    trackId: 'track4',
    stepBadge: 'STEP 16',
    specBadge: 'SPEC 34·37',
    shortTitle: 'Slide-Over 오버레이 드로어',
    fullTitle: 'Step 16 · Slide-Over 오버레이 드로어 (0px CenterStage 리사이즈 & 120fps 리사이즈)',
    atomicFeature: 'edgeDrawerSlots · toggleEdgeSlotDrawer',
    keywords: ['drawer', 'slide-over', 'overlay', '드로어', '오버레이'],
    Component: Step16SlideDrawerExample,
    files: {
      layoutTs: s16LayoutRaw,
      viewsTsx: s16ViewsRaw,
      indexTsx: s16IndexRaw
    }
  },
  {
    id: 'step17-responsive-collapse',
    trackId: 'track4',
    stepBadge: 'STEP 17',
    specBadge: 'SPEC 28',
    shortTitle: '반응형 자동 축소 시뮬레이터',
    fullTitle: 'Step 17 · 반응형 자동 축소 엔진 (right < 920px → left < 680px → bottom < 480px)',
    atomicFeature: 'responsiveCollapse · +32px Hysteresis',
    keywords: ['responsive', 'collapse', 'hysteresis', '반응형', '자동축소'],
    Component: Step17ResponsiveCollapseExample,
    files: {
      layoutTs: s17LayoutRaw,
      viewsTsx: s17ViewsRaw,
      indexTsx: s17IndexRaw
    }
  },
  {
    id: 'step18-time-machine',
    trackId: 'track4',
    stepBadge: 'STEP 18',
    specBadge: 'SPEC 29',
    shortTitle: '레이아웃 타임머신 (Alt+Z)',
    fullTitle: 'Step 18 · 30단계 링 버퍼 레이아웃 타임머신 (Alt+Z Undo / Alt+Shift+Z Redo)',
    atomicFeature: 'undoLayout · redoLayout · Ring Buffer',
    keywords: ['undo', 'redo', 'alt+z', 'history', '타임머신'],
    Component: Step18TimeMachineExample,
    files: {
      layoutTs: s18LayoutRaw,
      viewsTsx: s18ViewsRaw,
      indexTsx: s18IndexRaw
    }
  },
  {
    id: 'step19-css-themes',
    trackId: 'track4',
    stepBadge: 'STEP 19',
    specBadge: 'SPEC 16·17·27',
    shortTitle: 'Zero-Bleed CSS 테마 아키텍처',
    fullTitle: 'Step 19 · Zero-Bleed CSS-First 테마 아키텍처 (ws-islands · ws-darcula · ws-light)',
    atomicFeature: 'setTheme · [data-reddokia-theme] · --rd-*',
    keywords: ['theme', 'css', 'dark', 'light', 'islands', 'darcula', '테마'],
    Component: Step19CssThemesExample,
    files: {
      layoutTs: s19LayoutRaw,
      viewsTsx: s19ViewsRaw,
      indexTsx: s19IndexRaw
    }
  },
  {
    id: 'step20-resize-snapshot',
    trackId: 'track4',
    stepBadge: 'STEP 20',
    specBadge: 'SPEC 22·23',
    shortTitle: '120fps onViewResize · JSON 스냅샷',
    fullTitle: 'Step 20 · 120fps onViewResize 텔레메트리 · 키보드 A11y · JSON 스냅샷',
    atomicFeature: 'onViewResize · exportLayoutJson · importLayoutJson',
    keywords: ['resize', 'a11y', 'keyboard', 'json', 'snapshot', '스냅샷', '직렬화'],
    Component: Step20ResizeSnapshotExample,
    files: {
      layoutTs: s20LayoutRaw,
      viewsTsx: s20ViewsRaw,
      indexTsx: s20IndexRaw
    }
  }
];

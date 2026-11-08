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

import { Step01DeclarativeGridExample } from './scenarios/step01-declarative-grid';
import s01LayoutRaw from './scenarios/step01-declarative-grid/layout.ts?raw';
import s01ViewsRaw from './scenarios/step01-declarative-grid/views.tsx?raw';
import s01IndexRaw from './scenarios/step01-declarative-grid/index.tsx?raw';

import { Step02ConstraintsAndSnapExample } from './scenarios/step02-constraints-and-snap';
import s02LayoutRaw from './scenarios/step02-constraints-and-snap/layout.ts?raw';
import s02ViewsRaw from './scenarios/step02-constraints-and-snap/views.tsx?raw';
import s02IndexRaw from './scenarios/step02-constraints-and-snap/index.tsx?raw';

import { Step03CenterStageInvarianceExample } from './scenarios/step03-center-stage-invariance';
import s03LayoutRaw from './scenarios/step03-center-stage-invariance/layout.ts?raw';
import s03ViewsRaw from './scenarios/step03-center-stage-invariance/views.tsx?raw';
import s03IndexRaw from './scenarios/step03-center-stage-invariance/index.tsx?raw';

import { Step04CompassAndTabPinExample } from './scenarios/step04-compass-and-tab-pin';
import s04LayoutRaw from './scenarios/step04-compass-and-tab-pin/layout.ts?raw';
import s04ViewsRaw from './scenarios/step04-compass-and-tab-pin/views.tsx?raw';
import s04IndexRaw from './scenarios/step04-compass-and-tab-pin/index.tsx?raw';

import { Step05PreviewAndInlineRenameExample } from './scenarios/step05-preview-and-inline-rename';
import s05LayoutRaw from './scenarios/step05-preview-and-inline-rename/layout.ts?raw';
import s05ViewsRaw from './scenarios/step05-preview-and-inline-rename/views.tsx?raw';
import s05IndexRaw from './scenarios/step05-preview-and-inline-rename/index.tsx?raw';

import { Step06PinDirtyAndCloseGuardExample } from './scenarios/step06-pin-dirty-and-close-guard';
import s06LayoutRaw from './scenarios/step06-pin-dirty-and-close-guard/layout.ts?raw';
import s06ViewsRaw from './scenarios/step06-pin-dirty-and-close-guard/views.tsx?raw';
import s06IndexRaw from './scenarios/step06-pin-dirty-and-close-guard/index.tsx?raw';

import { Step07CustomTabAndHeaderExample } from './scenarios/step07-custom-tab-and-header';
import s07LayoutRaw from './scenarios/step07-custom-tab-and-header/layout.ts?raw';
import s07ViewsRaw from './scenarios/step07-custom-tab-and-header/views.tsx?raw';
import s07IndexRaw from './scenarios/step07-custom-tab-and-header/index.tsx?raw';

import { Step08ZeroUnmountAndLazyExample } from './scenarios/step08-zero-unmount-and-lazy';
import s08LayoutRaw from './scenarios/step08-zero-unmount-and-lazy/layout.ts?raw';
import s08ViewsRaw from './scenarios/step08-zero-unmount-and-lazy/views.tsx?raw';
import s08IndexRaw from './scenarios/step08-zero-unmount-and-lazy/index.tsx?raw';

import { Step09TearOffFloatingWindowsExample } from './scenarios/step09-tear-off-floating-windows';
import s09LayoutRaw from './scenarios/step09-tear-off-floating-windows/layout.ts?raw';
import s09ViewsRaw from './scenarios/step09-tear-off-floating-windows/views.tsx?raw';
import s09IndexRaw from './scenarios/step09-tear-off-floating-windows/index.tsx?raw';

import { Step10MultiMonitorPopoutExample } from './scenarios/step10-multi-monitor-popout';
import s10LayoutRaw from './scenarios/step10-multi-monitor-popout/layout.ts?raw';
import s10ViewsRaw from './scenarios/step10-multi-monitor-popout/views.tsx?raw';
import s10IndexRaw from './scenarios/step10-multi-monitor-popout/index.tsx?raw';

import { Step11DynamicViewsAndParamsExample } from './scenarios/step11-dynamic-views-and-params';
import s11LayoutRaw from './scenarios/step11-dynamic-views-and-params/layout.ts?raw';
import s11ViewsRaw from './scenarios/step11-dynamic-views-and-params/views.tsx?raw';
import s11IndexRaw from './scenarios/step11-dynamic-views-and-params/index.tsx?raw';

import { Step12EdgeSlotsAndSlideDrawerExample } from './scenarios/step12-edge-slots-and-slide-drawer';
import s12LayoutRaw from './scenarios/step12-edge-slots-and-slide-drawer/layout.ts?raw';
import s12ViewsRaw from './scenarios/step12-edge-slots-and-slide-drawer/views.tsx?raw';
import s12IndexRaw from './scenarios/step12-edge-slots-and-slide-drawer/index.tsx?raw';

import { Step13ResponsiveAndTimeMachineExample } from './scenarios/step13-responsive-and-time-machine';
import s13LayoutRaw from './scenarios/step13-responsive-and-time-machine/layout.ts?raw';
import s13ViewsRaw from './scenarios/step13-responsive-and-time-machine/views.tsx?raw';
import s13IndexRaw from './scenarios/step13-responsive-and-time-machine/index.tsx?raw';

import { Step14ThemesA11yAndSnapshotExample } from './scenarios/step14-themes-a11y-and-snapshot';
import s14LayoutRaw from './scenarios/step14-themes-a11y-and-snapshot/layout.ts?raw';
import s14ViewsRaw from './scenarios/step14-themes-a11y-and-snapshot/views.tsx?raw';
import s14IndexRaw from './scenarios/step14-themes-a11y-and-snapshot/index.tsx?raw';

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
    title: 'Featured Showcases',
    subtitle: 'WebGPU 3D 스튜디오 & 차세대 AI Code IDE'
  },
  {
    id: 'track1',
    title: 'Track 1 · 코어 레이아웃 & 지오메트리 솔버',
    subtitle: '선언적 2×2 그리드 · 2D 코너(+) · 크기 제약 · CenterStage'
  },
  {
    id: 'track2',
    title: 'Track 2 · 도킹 나침반 · 프리뷰/이름변경 · 커스텀 탭',
    subtitle: '5-Zone HUD · 탭 삽입 핀 · Preview/F2 · renderTab · 닫기 가드'
  },
  {
    id: 'track3',
    title: 'Track 3 · Tear-Off 플로팅 · 멀티모니터 · 포털',
    subtitle: 'Zero-Unmount/Lazy · Alt 스냅우회 플로팅 · window.open · 동적 뷰'
  },
  {
    id: 'track4',
    title: 'Track 4 · Slide-Over 드로어 · 타임머신 · 테마',
    subtitle: '120fps 드로어 리사이즈 · 반응형 축소 · Alt+Z 타임머신 · JSON'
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
    id: 'step01-declarative-grid',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    specBadge: 'SPEC 01·02·26',
    shortTitle: '선언적 그리드 & 2D 십자(+) 코너',
    fullTitle: 'Step 01 · 선언적 중첩 그리드(row/col) & 2D 십자(+) 코너 동시 리사이즈',
    atomicFeature: "type: 'row' | 'col' · 2D Corner Sash",
    keywords: ['row', 'col', 'grid', 'corner', 'sash', 'equalize', '코너', '분할'],
    Component: Step01DeclarativeGridExample,
    files: {
      layoutTs: s01LayoutRaw,
      viewsTsx: s01ViewsRaw,
      indexTsx: s01IndexRaw
    }
  },
  {
    id: 'step02-constraints-and-snap',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    specBadge: 'SPEC 03',
    shortTitle: '2-Pass 크기 제약 & 스냅 접기',
    fullTitle: 'Step 02 · 2-Pass 크기 제약(minSize/maxSize) · Cascade Push · 스냅 폴딩',
    atomicFeature: 'minSize · maxSize · snap: true',
    keywords: ['minsize', 'maxsize', 'snap', 'cascade', '제약', '스냅'],
    Component: Step02ConstraintsAndSnapExample,
    files: {
      layoutTs: s02LayoutRaw,
      viewsTsx: s02ViewsRaw,
      indexTsx: s02IndexRaw
    }
  },
  {
    id: 'step03-center-stage-invariance',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    specBadge: 'SPEC 04',
    shortTitle: '보호된 CenterStage 불변성',
    fullTitle: 'Step 03 · 보호된 메인 작업 영역(centerStage: true) & 빈 그룹 자동 정리',
    atomicFeature: 'centerStage: true · Auto-Prune',
    keywords: ['centerstage', 'prune', 'empty', '보호', '스테이지'],
    Component: Step03CenterStageInvarianceExample,
    files: {
      layoutTs: s03LayoutRaw,
      viewsTsx: s03ViewsRaw,
      indexTsx: s03IndexRaw
    }
  },
  {
    id: 'step04-compass-and-tab-pin',
    trackId: 'track2',
    stepBadge: 'STEP 04',
    specBadge: 'SPEC 07·08·32',
    shortTitle: '5-Zone 도킹 나침반 & 탭 삽입 핀',
    fullTitle: 'Step 04 · Visual 5-Zone 도킹 나침반 HUD · 전용 탭 삽입 핀 · 그룹 스왑',
    atomicFeature: 'DockCompassOverlay · Tab Pin · swapGroups',
    keywords: ['compass', 'hud', 'pin', 'swap', 'drag', '나침반', '스왑'],
    Component: Step04CompassAndTabPinExample,
    files: {
      layoutTs: s04LayoutRaw,
      viewsTsx: s04ViewsRaw,
      indexTsx: s04IndexRaw
    }
  },
  {
    id: 'step05-preview-and-inline-rename',
    trackId: 'track2',
    stepBadge: 'STEP 05',
    specBadge: 'SPEC 33',
    shortTitle: '이탤릭 프리뷰 탭 & 인라인 이름변경',
    fullTitle: 'Step 05 · 이탤릭 프리뷰 탭(preview: true) 승격 & F2 인라인 이름 변경',
    atomicFeature: 'preview · promotePreviewView · renamable',
    keywords: ['preview', 'italic', 'promote', 'rename', 'f2', '프리뷰', '이름변경'],
    Component: Step05PreviewAndInlineRenameExample,
    files: {
      layoutTs: s05LayoutRaw,
      viewsTsx: s05ViewsRaw,
      indexTsx: s05IndexRaw
    }
  },
  {
    id: 'step06-pin-dirty-and-close-guard',
    trackId: 'track2',
    stepBadge: 'STEP 06',
    specBadge: 'SPEC 09·10·11·26',
    shortTitle: '고정 탭 · 미저장 배지 · 닫기 가드',
    fullTitle: 'Step 06 · 고정 탭(pinned) · 미저장(dirty) · 휠 스크롤 · 비동기 닫기 가드',
    atomicFeature: 'pinned · dirty · onBeforeCloseView',
    keywords: ['pinned', 'dirty', 'badge', 'guard', 'close', 'scroll', '고정', '닫기'],
    Component: Step06PinDirtyAndCloseGuardExample,
    files: {
      layoutTs: s06LayoutRaw,
      viewsTsx: s06ViewsRaw,
      indexTsx: s06IndexRaw
    }
  },
  {
    id: 'step07-custom-tab-and-header',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    specBadge: 'SPEC 18·19·33',
    shortTitle: 'renderTab 커스텀 탭 & 헤더 슬롯',
    fullTitle: 'Step 07 · 커스텀 탭 렌더러(renderTab) · 그룹 헤더 액션 · 우클릭 메뉴',
    atomicFeature: 'renderTab · renderGroupHeaderActions',
    keywords: ['rendertab', 'custom', 'header', 'contextmenu', '커스텀탭', '우클릭'],
    Component: Step07CustomTabAndHeaderExample,
    files: {
      layoutTs: s07LayoutRaw,
      viewsTsx: s07ViewsRaw,
      indexTsx: s07IndexRaw
    }
  },
  {
    id: 'step08-zero-unmount-and-lazy',
    trackId: 'track3',
    stepBadge: 'STEP 08',
    specBadge: 'SPEC 12',
    shortTitle: 'Zero-Unmount 포털 & Lazy Mount',
    fullTitle: 'Step 08 · Zero-Unmount 포털 Keep-Alive & Smart Lazy Mount (eagerMount)',
    atomicFeature: 'Zero-Unmount Keep-Alive · eagerMount',
    keywords: ['zero-unmount', 'portal', 'lazy', 'eagermount', 'keep-alive', '포털'],
    Component: Step08ZeroUnmountAndLazyExample,
    files: {
      layoutTs: s08LayoutRaw,
      viewsTsx: s08ViewsRaw,
      indexTsx: s08IndexRaw
    }
  },
  {
    id: 'step09-tear-off-floating-windows',
    trackId: 'track3',
    stepBadge: 'STEP 09',
    specBadge: 'SPEC 14·36',
    shortTitle: 'Tear-Off 플로팅 (Alt 스냅 우회)',
    fullTitle: 'Step 09 · Tear-Off 드래그 플로팅(Alt 스냅 우회 & 외부 드롭) · 8방향 리사이즈',
    atomicFeature: "'tear-off-float' · Alt Bypass · floatView",
    keywords: ['tear-off', 'alt', 'float', 'floating', '8-way', '플로팅'],
    Component: Step09TearOffFloatingWindowsExample,
    files: {
      layoutTs: s09LayoutRaw,
      viewsTsx: s09ViewsRaw,
      indexTsx: s09IndexRaw
    }
  },
  {
    id: 'step10-multi-monitor-popout',
    trackId: 'track3',
    stepBadge: 'STEP 10',
    specBadge: 'SPEC 15',
    shortTitle: '멀티 모니터 네이티브 팝아웃',
    fullTitle: 'Step 10 · 멀티 모니터 네이티브 OS 브라우저 창 팝아웃 (window.open 포털)',
    atomicFeature: 'popoutView · recallPopoutWindow',
    keywords: ['popout', 'window.open', 'multi-monitor', '모니터', '팝아웃'],
    Component: Step10MultiMonitorPopoutExample,
    files: {
      layoutTs: s10LayoutRaw,
      viewsTsx: s10ViewsRaw,
      indexTsx: s10IndexRaw
    }
  },
  {
    id: 'step11-dynamic-views-and-params',
    trackId: 'track3',
    stepBadge: 'STEP 11',
    specBadge: 'SPEC 13',
    shortTitle: '런타임 무제한 동적 뷰 & params',
    fullTitle: 'Step 11 · 런타임 무제한 동적 뷰 생성 (templateId · registerView · params)',
    atomicFeature: 'openView(id, { templateId, params })',
    keywords: ['dynamic', 'params', 'templateid', 'registerview', '동적'],
    Component: Step11DynamicViewsAndParamsExample,
    files: {
      layoutTs: s11LayoutRaw,
      viewsTsx: s11ViewsRaw,
      indexTsx: s11IndexRaw
    }
  },
  {
    id: 'step12-edge-slots-and-slide-drawer',
    trackId: 'track4',
    stepBadge: 'STEP 12',
    specBadge: 'SPEC 05·34·37',
    shortTitle: '5-EdgeSlot & Slide-Over 드로어',
    fullTitle: 'Step 12 · 5-Corner EdgeSlot & Slide-Over 오버레이 드로어 (120fps 리사이즈)',
    atomicFeature: 'edgeDrawerSlots · toggleEdgeSlotDrawer',
    keywords: ['edgeslot', 'drawer', 'slide-over', 'overlay', '드로어', '사이드바'],
    Component: Step12EdgeSlotsAndSlideDrawerExample,
    files: {
      layoutTs: s12LayoutRaw,
      viewsTsx: s12ViewsRaw,
      indexTsx: s12IndexRaw
    }
  },
  {
    id: 'step13-responsive-and-time-machine',
    trackId: 'track4',
    stepBadge: 'STEP 13',
    specBadge: 'SPEC 28·29',
    shortTitle: '반응형 축소 & Alt+Z 타임머신',
    fullTitle: 'Step 13 · 반응형 자동 축소 시뮬레이터 & 30단계 레이아웃 타임머신(Alt+Z)',
    atomicFeature: 'responsiveCollapse · undoLayout · redoLayout',
    keywords: ['responsive', 'collapse', 'undo', 'redo', 'alt+z', '반응형', '타임머신'],
    Component: Step13ResponsiveAndTimeMachineExample,
    files: {
      layoutTs: s13LayoutRaw,
      viewsTsx: s13ViewsRaw,
      indexTsx: s13IndexRaw
    }
  },
  {
    id: 'step14-themes-a11y-and-snapshot',
    trackId: 'track4',
    stepBadge: 'STEP 14',
    specBadge: 'SPEC 16·17·22·23·27',
    shortTitle: 'CSS 테마 · onViewResize · JSON',
    fullTitle: 'Step 14 · Zero-Bleed CSS 테마 · 120fps onViewResize · 키보드 · JSON 스냅샷',
    atomicFeature: 'theme · onViewResize · exportSnapshotJson',
    keywords: ['theme', 'css', 'resize', 'a11y', 'json', 'snapshot', '테마', '스냅샷'],
    Component: Step14ThemesA11yAndSnapshotExample,
    files: {
      layoutTs: s14LayoutRaw,
      viewsTsx: s14ViewsRaw,
      indexTsx: s14IndexRaw
    }
  }
];

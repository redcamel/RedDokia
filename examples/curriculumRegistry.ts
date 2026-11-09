import React from 'react';
import type { StepSourceFiles } from './components/CodeInspectorDrawer';

import { ShowcaseWebGpuStudioExample } from './showcase/webgpu-studio';
import webgpuLayoutSchemaRaw from './showcase/webgpu-studio/layoutSchema.ts?raw';
import webgpuViewsSchemaRaw from './showcase/webgpu-studio/viewsSchema.ts?raw';
import webgpuPanelsRaw from './showcase/webgpu-studio/panels.tsx?raw';
import webgpuIndexRaw from './showcase/webgpu-studio/index.tsx?raw';

import { ShowcaseAiIdeExample } from './showcase/ai-ide';
import aiIdeLayoutSchemaRaw from './showcase/ai-ide/layoutSchema.ts?raw';
import aiIdeViewsSchemaRaw from './showcase/ai-ide/viewsSchema.ts?raw';
import aiIdePanelsRaw from './showcase/ai-ide/panels.tsx?raw';
import aiIdeIndexRaw from './showcase/ai-ide/index.tsx?raw';

import { Step01BasicSplitExample } from './tutorial/step01-basic-split';
import s01LayoutSchemaRaw from './tutorial/step01-basic-split/layoutSchema.ts?raw';
import s01ViewsSchemaRaw from './tutorial/step01-basic-split/viewsSchema.ts?raw';
import s01PanelsRaw from './tutorial/step01-basic-split/panels.tsx?raw';
import s01IndexRaw from './tutorial/step01-basic-split/index.tsx?raw';

import { Step02NestedCornerExample } from './tutorial/step02-nested-corner';
import s02LayoutSchemaRaw from './tutorial/step02-nested-corner/layoutSchema.ts?raw';
import s02ViewsSchemaRaw from './tutorial/step02-nested-corner/viewsSchema.ts?raw';
import s02PanelsRaw from './tutorial/step02-nested-corner/panels.tsx?raw';
import s02IndexRaw from './tutorial/step02-nested-corner/index.tsx?raw';

import { Step03ConstraintsSnapExample } from './tutorial/step03-constraints-snap';
import s03LayoutSchemaRaw from './tutorial/step03-constraints-snap/layoutSchema.ts?raw';
import s03ViewsSchemaRaw from './tutorial/step03-constraints-snap/viewsSchema.ts?raw';
import s03PanelsRaw from './tutorial/step03-constraints-snap/panels.tsx?raw';
import s03IndexRaw from './tutorial/step03-constraints-snap/index.tsx?raw';

import { Step04CenterStageExample } from './tutorial/step04-center-stage';
import s04LayoutSchemaRaw from './tutorial/step04-center-stage/layoutSchema.ts?raw';
import s04ViewsSchemaRaw from './tutorial/step04-center-stage/viewsSchema.ts?raw';
import s04PanelsRaw from './tutorial/step04-center-stage/panels.tsx?raw';
import s04IndexRaw from './tutorial/step04-center-stage/index.tsx?raw';

import { Step05EdgeSlotsExample } from './tutorial/step05-edge-slots';
import s05LayoutSchemaRaw from './tutorial/step05-edge-slots/layoutSchema.ts?raw';
import s05ViewsSchemaRaw from './tutorial/step05-edge-slots/viewsSchema.ts?raw';
import s05PanelsRaw from './tutorial/step05-edge-slots/panels.tsx?raw';
import s05IndexRaw from './tutorial/step05-edge-slots/index.tsx?raw';

import { Step06HeaderlessLockedExample } from './tutorial/step06-headerless-locked';
import s06LayoutSchemaRaw from './tutorial/step06-headerless-locked/layoutSchema.ts?raw';
import s06ViewsSchemaRaw from './tutorial/step06-headerless-locked/viewsSchema.ts?raw';
import s06PanelsRaw from './tutorial/step06-headerless-locked/panels.tsx?raw';
import s06IndexRaw from './tutorial/step06-headerless-locked/index.tsx?raw';

import { Step07CompassDockingExample } from './tutorial/step07-compass-docking';
import s07LayoutSchemaRaw from './tutorial/step07-compass-docking/layoutSchema.ts?raw';
import s07ViewsSchemaRaw from './tutorial/step07-compass-docking/viewsSchema.ts?raw';
import s07PanelsRaw from './tutorial/step07-compass-docking/panels.tsx?raw';
import s07IndexRaw from './tutorial/step07-compass-docking/index.tsx?raw';

import { Step08PreviewRenameExample } from './tutorial/step08-preview-rename';
import s08LayoutSchemaRaw from './tutorial/step08-preview-rename/layoutSchema.ts?raw';
import s08ViewsSchemaRaw from './tutorial/step08-preview-rename/viewsSchema.ts?raw';
import s08PanelsRaw from './tutorial/step08-preview-rename/panels.tsx?raw';
import s08IndexRaw from './tutorial/step08-preview-rename/index.tsx?raw';

import { Step09PinnedTabsExample } from './tutorial/step09-pinned-tabs';
import s09LayoutSchemaRaw from './tutorial/step09-pinned-tabs/layoutSchema.ts?raw';
import s09ViewsSchemaRaw from './tutorial/step09-pinned-tabs/viewsSchema.ts?raw';
import s09PanelsRaw from './tutorial/step09-pinned-tabs/panels.tsx?raw';
import s09IndexRaw from './tutorial/step09-pinned-tabs/index.tsx?raw';

import { Step10DirtyBadgeExample } from './tutorial/step10-dirty-badge';
import s10LayoutSchemaRaw from './tutorial/step10-dirty-badge/layoutSchema.ts?raw';
import s10ViewsSchemaRaw from './tutorial/step10-dirty-badge/viewsSchema.ts?raw';
import s10PanelsRaw from './tutorial/step10-dirty-badge/panels.tsx?raw';
import s10IndexRaw from './tutorial/step10-dirty-badge/index.tsx?raw';

import { Step11CloseGuardExample } from './tutorial/step11-close-guard';
import s11LayoutSchemaRaw from './tutorial/step11-close-guard/layoutSchema.ts?raw';
import s11ViewsSchemaRaw from './tutorial/step11-close-guard/viewsSchema.ts?raw';
import s11PanelsRaw from './tutorial/step11-close-guard/panels.tsx?raw';
import s11IndexRaw from './tutorial/step11-close-guard/index.tsx?raw';

import { Step12MruBulkCloseExample } from './tutorial/step12-mru-bulk-close';
import s12LayoutSchemaRaw from './tutorial/step12-mru-bulk-close/layoutSchema.ts?raw';
import s12ViewsSchemaRaw from './tutorial/step12-mru-bulk-close/viewsSchema.ts?raw';
import s12PanelsRaw from './tutorial/step12-mru-bulk-close/panels.tsx?raw';
import s12IndexRaw from './tutorial/step12-mru-bulk-close/index.tsx?raw';

import { Step13CustomTabExample } from './tutorial/step13-custom-tab';
import s13LayoutSchemaRaw from './tutorial/step13-custom-tab/layoutSchema.ts?raw';
import s13ViewsSchemaRaw from './tutorial/step13-custom-tab/viewsSchema.ts?raw';
import s13PanelsRaw from './tutorial/step13-custom-tab/panels.tsx?raw';
import s13IndexRaw from './tutorial/step13-custom-tab/index.tsx?raw';

import { Step14ZeroUnmountExample } from './tutorial/step14-zero-unmount';
import s14LayoutSchemaRaw from './tutorial/step14-zero-unmount/layoutSchema.ts?raw';
import s14ViewsSchemaRaw from './tutorial/step14-zero-unmount/viewsSchema.ts?raw';
import s14PanelsRaw from './tutorial/step14-zero-unmount/panels.tsx?raw';
import s14IndexRaw from './tutorial/step14-zero-unmount/index.tsx?raw';

import { Step15DynamicViewsExample } from './tutorial/step15-dynamic-views';
import s15LayoutSchemaRaw from './tutorial/step15-dynamic-views/layoutSchema.ts?raw';
import s15ViewsSchemaRaw from './tutorial/step15-dynamic-views/viewsSchema.ts?raw';
import s15PanelsRaw from './tutorial/step15-dynamic-views/panels.tsx?raw';
import s15IndexRaw from './tutorial/step15-dynamic-views/index.tsx?raw';

import { Step16TearOffFloatExample } from './tutorial/step16-tear-off-float';
import s16LayoutSchemaRaw from './tutorial/step16-tear-off-float/layoutSchema.ts?raw';
import s16ViewsSchemaRaw from './tutorial/step16-tear-off-float/viewsSchema.ts?raw';
import s16PanelsRaw from './tutorial/step16-tear-off-float/panels.tsx?raw';
import s16IndexRaw from './tutorial/step16-tear-off-float/index.tsx?raw';

import { Step17PopoutPortalExample } from './tutorial/step17-popout-portal';
import s17LayoutSchemaRaw from './tutorial/step17-popout-portal/layoutSchema.ts?raw';
import s17ViewsSchemaRaw from './tutorial/step17-popout-portal/viewsSchema.ts?raw';
import s17PanelsRaw from './tutorial/step17-popout-portal/panels.tsx?raw';
import s17IndexRaw from './tutorial/step17-popout-portal/index.tsx?raw';

import { Step18SlideDrawerExample } from './tutorial/step18-slide-drawer';
import s18LayoutSchemaRaw from './tutorial/step18-slide-drawer/layoutSchema.ts?raw';
import s18ViewsSchemaRaw from './tutorial/step18-slide-drawer/viewsSchema.ts?raw';
import s18PanelsRaw from './tutorial/step18-slide-drawer/panels.tsx?raw';
import s18IndexRaw from './tutorial/step18-slide-drawer/index.tsx?raw';

import { Step19ResponsiveCollapseExample } from './tutorial/step19-responsive-collapse';
import s19LayoutSchemaRaw from './tutorial/step19-responsive-collapse/layoutSchema.ts?raw';
import s19ViewsSchemaRaw from './tutorial/step19-responsive-collapse/viewsSchema.ts?raw';
import s19PanelsRaw from './tutorial/step19-responsive-collapse/panels.tsx?raw';
import s19IndexRaw from './tutorial/step19-responsive-collapse/index.tsx?raw';

import { Step20TimeMachineExample } from './tutorial/step20-time-machine';
import s20LayoutSchemaRaw from './tutorial/step20-time-machine/layoutSchema.ts?raw';
import s20ViewsSchemaRaw from './tutorial/step20-time-machine/viewsSchema.ts?raw';
import s20PanelsRaw from './tutorial/step20-time-machine/panels.tsx?raw';
import s20IndexRaw from './tutorial/step20-time-machine/index.tsx?raw';

import { Step21ThemesI18nExample } from './tutorial/step21-themes-i18n';
import s21LayoutSchemaRaw from './tutorial/step21-themes-i18n/layoutSchema.ts?raw';
import s21ViewsSchemaRaw from './tutorial/step21-themes-i18n/viewsSchema.ts?raw';
import s21PanelsRaw from './tutorial/step21-themes-i18n/panels.tsx?raw';
import s21IndexRaw from './tutorial/step21-themes-i18n/index.tsx?raw';

import { Step22ResizeSnapshotExample } from './tutorial/step22-resize-snapshot';
import s22LayoutSchemaRaw from './tutorial/step22-resize-snapshot/layoutSchema.ts?raw';
import s22ViewsSchemaRaw from './tutorial/step22-resize-snapshot/viewsSchema.ts?raw';
import s22PanelsRaw from './tutorial/step22-resize-snapshot/panels.tsx?raw';
import s22IndexRaw from './tutorial/step22-resize-snapshot/index.tsx?raw';

export type TrackId = 'showcase' | 'track1' | 'track2' | 'track3' | 'track4';
export type ExampleCategory = 'showcase' | 'tutorial';

export interface CurriculumStepItem {
  id: string;
  category: ExampleCategory;
  folderPath: string;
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
  category: ExampleCategory;
  title: string;
  subtitle: string;
}

export const CURRICULUM_TRACKS: CurriculumTrackMeta[] = [
  {
    id: 'showcase',
    category: 'showcase',
    title: 'Production Showcases (2)',
    subtitle: 'WebGPU 3D 스튜디오 & 차세대 AI Code IDE'
  },
  {
    id: 'track1',
    category: 'tutorial',
    title: 'Track 1 · 레이아웃 & 그룹 옵션 (Step 01~06)',
    subtitle: '기초 분할 · 2D 코너(+) · 크기 제약 · CenterStage · EdgeSlot · 헤더리스/잠금'
  },
  {
    id: 'track2',
    category: 'tutorial',
    title: 'Track 2 · 도킹 & 탭 라이프사이클 (Step 07~13)',
    subtitle: '5-Zone 나침반 · 프리뷰/F2 · 고정 · 미저장 · 닫기가드 · MRU/일괄닫기 · renderTab'
  },
  {
    id: 'track3',
    category: 'tutorial',
    title: 'Track 3 · 포털 · 플로팅 · 팝아웃 (Step 14~17)',
    subtitle: 'Zero-Unmount/Lazy · 동적 뷰 · 멀티탭 플로팅 · 멀티탭 OS 팝아웃'
  },
  {
    id: 'track4',
    category: 'tutorial',
    title: 'Track 4 · 드로어 · 타임머신 · 테마/i18n (Step 18~22)',
    subtitle: 'Slide-Over 드로어 · 반응형 축소 · Alt+Z 타임머신 · 테마/한영전환 · 스냅샷'
  }
];

export const CURRICULUM_STEPS: CurriculumStepItem[] = [
  {
    id: 'showcase-webgpu-studio',
    category: 'showcase',
    folderPath: 'examples/showcase/webgpu-studio',
    trackId: 'showcase',
    stepBadge: 'STUDIO 3D',
    specBadge: 'SPEC 01~69',
    shortTitle: 'WebGPU 3D & Shader Studio',
    fullTitle: 'Showcase 1 · WebGPU 3D Engine & Shader Studio (Zero-Unmount)',
    atomicFeature: '60fps Canvas · Slide-Over Drawer · Tear-Off Float',
    keywords: ['showcase', 'webgpu', '3d', 'studio', 'shader', 'drawer', 'float'],
    Component: ShowcaseWebGpuStudioExample,
    files: {
      layoutSchemaTs: webgpuLayoutSchemaRaw,
      viewsSchemaTs: webgpuViewsSchemaRaw,
      panelsTsx: webgpuPanelsRaw,
      indexTsx: webgpuIndexRaw
    }
  },
  {
    id: 'showcase-ai-ide',
    category: 'showcase',
    folderPath: 'examples/showcase/ai-ide',
    trackId: 'showcase',
    stepBadge: 'AI IDE',
    specBadge: 'SPEC 26~69',
    shortTitle: 'Next-Gen AI Code IDE',
    fullTitle: 'Showcase 2 · Next-Gen AI Code IDE (Preview · Rename · AI Drawer)',
    atomicFeature: 'Preview Tab · F2 Rename · renderTab · Alt+Z Undo',
    keywords: ['showcase', 'ai', 'ide', 'preview', 'rename', 'f2', 'copilot', 'undo'],
    Component: ShowcaseAiIdeExample,
    files: {
      layoutSchemaTs: aiIdeLayoutSchemaRaw,
      viewsSchemaTs: aiIdeViewsSchemaRaw,
      panelsTsx: aiIdePanelsRaw,
      indexTsx: aiIdeIndexRaw
    }
  },
  {
    id: 'step01-basic-split',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step01-basic-split',
    trackId: 'track1',
    stepBadge: 'STEP 01',
    specBadge: 'SPEC 01·26',
    shortTitle: '기초 2분할 (row / col)',
    fullTitle: 'Step 01 · 기초 2분할 (row / col) & Sash 더블클릭 균등 분할',
    atomicFeature: "type: 'row' | 'col' · Equalize",
    keywords: ['row', 'col', 'basic', 'split', 'equalize', '분할'],
    Component: Step01BasicSplitExample,
    files: {
      layoutSchemaTs: s01LayoutSchemaRaw,
      viewsSchemaTs: s01ViewsSchemaRaw,
      panelsTsx: s01PanelsRaw,
      indexTsx: s01IndexRaw
    }
  },
  {
    id: 'step02-nested-corner',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step02-nested-corner',
    trackId: 'track1',
    stepBadge: 'STEP 02',
    specBadge: 'SPEC 02',
    shortTitle: '중첩 그리드 & 2D 십자(+) 코너',
    fullTitle: 'Step 02 · 2×2 중첩 그리드 & 2D 십자(+) 코너 동시 리사이즈',
    atomicFeature: 'Nested Grid · 2D Corner Sash (+)',
    keywords: ['nested', 'quad', 'corner', 'sash', '중첩', '코너'],
    Component: Step02NestedCornerExample,
    files: {
      layoutSchemaTs: s02LayoutSchemaRaw,
      viewsSchemaTs: s02ViewsSchemaRaw,
      panelsTsx: s02PanelsRaw,
      indexTsx: s02IndexRaw
    }
  },
  {
    id: 'step03-constraints-snap',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step03-constraints-snap',
    trackId: 'track1',
    stepBadge: 'STEP 03',
    specBadge: 'SPEC 03',
    shortTitle: '크기 제약 & 스냅 접기',
    fullTitle: 'Step 03 · 2-Pass 크기 제약 (minSize/maxSize) & 스냅 폴딩 (snap)',
    atomicFeature: 'minSize · maxSize · snap: true',
    keywords: ['minsize', 'maxsize', 'snap', 'constraint', '제약', '스냅'],
    Component: Step03ConstraintsSnapExample,
    files: {
      layoutSchemaTs: s03LayoutSchemaRaw,
      viewsSchemaTs: s03ViewsSchemaRaw,
      panelsTsx: s03PanelsRaw,
      indexTsx: s03IndexRaw
    }
  },
  {
    id: 'step04-center-stage',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step04-center-stage',
    trackId: 'track1',
    stepBadge: 'STEP 04',
    specBadge: 'SPEC 04',
    shortTitle: '보호된 CenterStage 불변성',
    fullTitle: 'Step 04 · 보호된 메인 작업 영역 (centerStage: true) & Auto-Prune',
    atomicFeature: 'centerStage: true · Auto-Prune',
    keywords: ['centerstage', 'prune', 'empty', '보호', '스테이지'],
    Component: Step04CenterStageExample,
    files: {
      layoutSchemaTs: s04LayoutSchemaRaw,
      viewsSchemaTs: s04ViewsSchemaRaw,
      panelsTsx: s04PanelsRaw,
      indexTsx: s04IndexRaw
    }
  },
  {
    id: 'step05-edge-slots',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step05-edge-slots',
    trackId: 'track1',
    stepBadge: 'STEP 05',
    specBadge: 'SPEC 05',
    shortTitle: '5-Corner 엣지 슬롯 독',
    fullTitle: 'Step 05 · 5-Corner EdgeSlot 사이드바 & 하단 독 자동 매핑',
    atomicFeature: 'edgeSlot (5 Corners)',
    keywords: ['edgeslot', 'sidebar', 'bottom', '사이드바', '슬롯'],
    Component: Step05EdgeSlotsExample,
    files: {
      layoutSchemaTs: s05LayoutSchemaRaw,
      viewsSchemaTs: s05ViewsSchemaRaw,
      panelsTsx: s05PanelsRaw,
      indexTsx: s05IndexRaw
    }
  },
  {
    id: 'step06-headerless-locked',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step06-headerless-locked',
    trackId: 'track1',
    stepBadge: 'STEP 06',
    specBadge: 'SPEC 59·63',
    shortTitle: '헤더리스 & 잠금 그룹',
    fullTitle: 'Step 06 · 헤더리스 크롬(showHeader: false) & 잠금 그룹(locked: true)',
    atomicFeature: 'showHeader: false · locked: true · setGroupOptions',
    keywords: ['showheader', 'headerless', 'locked', 'kiosk', '헤더리스', '잠금'],
    Component: Step06HeaderlessLockedExample,
    files: {
      layoutSchemaTs: s06LayoutSchemaRaw,
      viewsSchemaTs: s06ViewsSchemaRaw,
      panelsTsx: s06PanelsRaw,
      indexTsx: s06IndexRaw
    }
  },
  {
    id: 'step07-compass-docking',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step07-compass-docking',
    trackId: 'track2',
    stepBadge: 'STEP 07',
    specBadge: 'SPEC 07·08·32·43',
    shortTitle: '5-Zone 도킹 나침반 & 탭 핀',
    fullTitle: 'Step 07 · Visual 5-Zone 도킹 나침반 HUD · 탭 삽입 핀 · 그룹 스왑',
    atomicFeature: 'DockCompassOverlay · Tab Pin · swapGroups',
    keywords: ['compass', 'hud', 'pin', 'swap', 'drag', '나침반', '스왑'],
    Component: Step07CompassDockingExample,
    files: {
      layoutSchemaTs: s07LayoutSchemaRaw,
      viewsSchemaTs: s07ViewsSchemaRaw,
      panelsTsx: s07PanelsRaw,
      indexTsx: s07IndexRaw
    }
  },
  {
    id: 'step08-preview-rename',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step08-preview-rename',
    trackId: 'track2',
    stepBadge: 'STEP 08',
    specBadge: 'SPEC 33',
    shortTitle: '이탤릭 프리뷰 탭 & F2 이름변경',
    fullTitle: 'Step 08 · 이탤릭 프리뷰 탭(preview: true) 승격 & F2 인라인 이름 변경',
    atomicFeature: 'preview · promotePreviewView · renamable',
    keywords: ['preview', 'italic', 'promote', 'rename', 'f2', '프리뷰', '이름변경'],
    Component: Step08PreviewRenameExample,
    files: {
      layoutSchemaTs: s08LayoutSchemaRaw,
      viewsSchemaTs: s08ViewsSchemaRaw,
      panelsTsx: s08PanelsRaw,
      indexTsx: s08IndexRaw
    }
  },
  {
    id: 'step09-pinned-tabs',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step09-pinned-tabs',
    trackId: 'track2',
    stepBadge: 'STEP 09',
    specBadge: 'SPEC 09·26·42',
    shortTitle: '고정 탭(pinned) & 휠 스크롤',
    fullTitle: 'Step 09 · 고정 탭(pinned: true) 좌측 격리 & 탭 오버플로우 휠 스크롤',
    atomicFeature: 'pinned · togglePinView · Wheel Scroll',
    keywords: ['pinned', 'pin', 'closable', 'scroll', '고정'],
    Component: Step09PinnedTabsExample,
    files: {
      layoutSchemaTs: s09LayoutSchemaRaw,
      viewsSchemaTs: s09ViewsSchemaRaw,
      panelsTsx: s09PanelsRaw,
      indexTsx: s09IndexRaw
    }
  },
  {
    id: 'step10-dirty-badge',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step10-dirty-badge',
    trackId: 'track2',
    stepBadge: 'STEP 10',
    specBadge: 'SPEC 10',
    shortTitle: '미저장 점(dirty) & 알림 배지',
    fullTitle: 'Step 10 · 미저장 표시자(dirty ●) · 알림 배지(badge) & 실시간 패치',
    atomicFeature: 'dirty · badge · setViewDirty · updateView',
    keywords: ['dirty', 'badge', 'unsaved', 'updateview', '미저장', '배지'],
    Component: Step10DirtyBadgeExample,
    files: {
      layoutSchemaTs: s10LayoutSchemaRaw,
      viewsSchemaTs: s10ViewsSchemaRaw,
      panelsTsx: s10PanelsRaw,
      indexTsx: s10IndexRaw
    }
  },
  {
    id: 'step11-close-guard',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step11-close-guard',
    trackId: 'track2',
    stepBadge: 'STEP 11',
    specBadge: 'SPEC 11',
    shortTitle: '비동기 닫기 가드 (Promise)',
    fullTitle: 'Step 11 · 비동기 탭 닫기 인터셉터 (onBeforeCloseView Promise)',
    atomicFeature: 'onBeforeCloseView -> Promise<boolean>',
    keywords: ['close', 'guard', 'promise', 'modal', '닫기', '가드'],
    Component: Step11CloseGuardExample,
    files: {
      layoutSchemaTs: s11LayoutSchemaRaw,
      viewsSchemaTs: s11ViewsSchemaRaw,
      panelsTsx: s11PanelsRaw,
      indexTsx: s11IndexRaw
    }
  },
  {
    id: 'step12-mru-bulk-close',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step12-mru-bulk-close',
    trackId: 'track2',
    stepBadge: 'STEP 12',
    specBadge: 'SPEC 41',
    shortTitle: '탭 일괄 닫기 & MRU 포커스',
    fullTitle: 'Step 12 · 탭 일괄 닫기(closeOtherViews/closeSavedViews) & MRU 포커스 복귀',
    atomicFeature: 'MRU Focus · closeOtherViews · closeSavedViews',
    keywords: ['mru', 'bulk', 'closeotherviews', 'closesavedviews', '일괄닫기'],
    Component: Step12MruBulkCloseExample,
    files: {
      layoutSchemaTs: s12LayoutSchemaRaw,
      viewsSchemaTs: s12ViewsSchemaRaw,
      panelsTsx: s12PanelsRaw,
      indexTsx: s12IndexRaw
    }
  },
  {
    id: 'step13-custom-tab',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step13-custom-tab',
    trackId: 'track2',
    stepBadge: 'STEP 13',
    specBadge: 'SPEC 18·19·33',
    shortTitle: 'renderTab 커스텀 탭 & 헤더 슬롯',
    fullTitle: 'Step 13 · 커스텀 탭 렌더러(renderTab) · 그룹 헤더 액션 · 우클릭 메뉴',
    atomicFeature: 'renderTab · renderGroupHeaderActions',
    keywords: ['rendertab', 'custom', 'header', 'contextmenu', '커스텀탭', '우클릭'],
    Component: Step13CustomTabExample,
    files: {
      layoutSchemaTs: s13LayoutSchemaRaw,
      viewsSchemaTs: s13ViewsSchemaRaw,
      panelsTsx: s13PanelsRaw,
      indexTsx: s13IndexRaw
    }
  },
  {
    id: 'step14-zero-unmount',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step14-zero-unmount',
    trackId: 'track3',
    stepBadge: 'STEP 14',
    specBadge: 'SPEC 12',
    shortTitle: 'Zero-Unmount 포털 & Lazy Mount',
    fullTitle: 'Step 14 · Zero-Unmount 포털 Keep-Alive & Smart Lazy Mount (eagerMount)',
    atomicFeature: 'Zero-Unmount Keep-Alive · eagerMount',
    keywords: ['zero-unmount', 'portal', 'lazy', 'eagermount', 'keep-alive', '포털'],
    Component: Step14ZeroUnmountExample,
    files: {
      layoutSchemaTs: s14LayoutSchemaRaw,
      viewsSchemaTs: s14ViewsSchemaRaw,
      panelsTsx: s14PanelsRaw,
      indexTsx: s14IndexRaw
    }
  },
  {
    id: 'step15-dynamic-views',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step15-dynamic-views',
    trackId: 'track3',
    stepBadge: 'STEP 15',
    specBadge: 'SPEC 13',
    shortTitle: '동적 뷰 무제한 생성 & params',
    fullTitle: 'Step 15 · 런타임 무제한 동적 뷰 생성 (templateId · registerView · params)',
    atomicFeature: 'openView(id, { templateId, params })',
    keywords: ['dynamic', 'params', 'templateid', 'registerview', '동적'],
    Component: Step15DynamicViewsExample,
    files: {
      layoutSchemaTs: s15LayoutSchemaRaw,
      viewsSchemaTs: s15ViewsSchemaRaw,
      panelsTsx: s15PanelsRaw,
      indexTsx: s15IndexRaw
    }
  },
  {
    id: 'step16-tear-off-float',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step16-tear-off-float',
    trackId: 'track3',
    stepBadge: 'STEP 16',
    specBadge: 'SPEC 14·36·61',
    shortTitle: '플로팅 윈도우 (단일 & 멀티탭)',
    fullTitle: 'Step 16 · Tear-Off 드래그 플로팅(Alt 스냅 우회) · floatView & 멀티탭 floatGroup',
    atomicFeature: 'floatView · floatGroup · Alt Bypass',
    keywords: ['tear-off', 'alt', 'float', 'floatgroup', 'floating', '플로팅'],
    Component: Step16TearOffFloatExample,
    files: {
      layoutSchemaTs: s16LayoutSchemaRaw,
      viewsSchemaTs: s16ViewsSchemaRaw,
      panelsTsx: s16PanelsRaw,
      indexTsx: s16IndexRaw
    }
  },
  {
    id: 'step17-popout-portal',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step17-popout-portal',
    trackId: 'track3',
    stepBadge: 'STEP 17',
    specBadge: 'SPEC 15·63·65',
    shortTitle: '멀티 모니터 팝아웃 (단일 & 멀티탭)',
    fullTitle: 'Step 17 · 멀티 모니터 OS 창 팝아웃 (popoutView & 멀티탭 popoutGroup)',
    atomicFeature: 'popoutView · popoutGroup · Per-Tab Recall',
    keywords: ['popout', 'popoutgroup', 'window.open', 'multi-monitor', '팝아웃'],
    Component: Step17PopoutPortalExample,
    files: {
      layoutSchemaTs: s17LayoutSchemaRaw,
      viewsSchemaTs: s17ViewsSchemaRaw,
      panelsTsx: s17PanelsRaw,
      indexTsx: s17IndexRaw
    }
  },
  {
    id: 'step18-slide-drawer',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step18-slide-drawer',
    trackId: 'track4',
    stepBadge: 'STEP 18',
    specBadge: 'SPEC 34·37',
    shortTitle: 'Slide-Over 오버레이 드로어',
    fullTitle: 'Step 18 · Slide-Over 오버레이 드로어 (0px CenterStage 리사이즈 & 120fps 리사이즈)',
    atomicFeature: 'edgeDrawerSlots · toggleEdgeSlotDrawer',
    keywords: ['drawer', 'slide-over', 'overlay', '드로어', '오버레이'],
    Component: Step18SlideDrawerExample,
    files: {
      layoutSchemaTs: s18LayoutSchemaRaw,
      viewsSchemaTs: s18ViewsSchemaRaw,
      panelsTsx: s18PanelsRaw,
      indexTsx: s18IndexRaw
    }
  },
  {
    id: 'step19-responsive-collapse',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step19-responsive-collapse',
    trackId: 'track4',
    stepBadge: 'STEP 19',
    specBadge: 'SPEC 28',
    shortTitle: '반응형 자동 축소 시뮬레이터',
    fullTitle: 'Step 19 · 반응형 자동 축소 엔진 (right < 920px → left < 680px → bottom < 480px)',
    atomicFeature: 'responsiveCollapse · +32px Hysteresis',
    keywords: ['responsive', 'collapse', 'hysteresis', '반응형', '자동축소'],
    Component: Step19ResponsiveCollapseExample,
    files: {
      layoutSchemaTs: s19LayoutSchemaRaw,
      viewsSchemaTs: s19ViewsSchemaRaw,
      panelsTsx: s19PanelsRaw,
      indexTsx: s19IndexRaw
    }
  },
  {
    id: 'step20-time-machine',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step20-time-machine',
    trackId: 'track4',
    stepBadge: 'STEP 20',
    specBadge: 'SPEC 29·67',
    shortTitle: '레이아웃 타임머신 (Alt+Z)',
    fullTitle: 'Step 20 · 30단계 링 버퍼 레이아웃 타임머신 (Alt+Z Undo / Alt+Shift+Z Redo)',
    atomicFeature: 'undoLayout · redoLayout · Ring Buffer',
    keywords: ['undo', 'redo', 'alt+z', 'history', '타임머신'],
    Component: Step20TimeMachineExample,
    files: {
      layoutSchemaTs: s20LayoutSchemaRaw,
      viewsSchemaTs: s20ViewsSchemaRaw,
      panelsTsx: s20PanelsRaw,
      indexTsx: s20IndexRaw
    }
  },
  {
    id: 'step21-themes-i18n',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step21-themes-i18n',
    trackId: 'track4',
    stepBadge: 'STEP 21',
    specBadge: 'SPEC 16·27·44',
    shortTitle: 'CSS 테마 & 다국어(ko/en)',
    fullTitle: 'Step 21 · Zero-Bleed CSS 테마 아키텍처 & 런타임 다국어(ko / en) 전환',
    atomicFeature: "setTheme · setLocale('ko' | 'en') · --rd-*",
    keywords: ['theme', 'css', 'dark', 'light', 'locale', 'i18n', '테마', '다국어'],
    Component: Step21ThemesI18nExample,
    files: {
      layoutSchemaTs: s21LayoutSchemaRaw,
      viewsSchemaTs: s21ViewsSchemaRaw,
      panelsTsx: s21PanelsRaw,
      indexTsx: s21IndexRaw
    }
  },
  {
    id: 'step22-resize-snapshot',
    category: 'tutorial',
    folderPath: 'examples/tutorial/step22-resize-snapshot',
    trackId: 'track4',
    stepBadge: 'STEP 22',
    specBadge: 'SPEC 22·23',
    shortTitle: '120fps onViewResize · JSON 스냅샷',
    fullTitle: 'Step 22 · 120fps onViewResize 텔레메트리 · 키보드 A11y · JSON 스냅샷',
    atomicFeature: 'onViewResize · exportLayoutJson · importLayoutJson',
    keywords: ['resize', 'a11y', 'keyboard', 'json', 'snapshot', '스냅샷', '직렬화'],
    Component: Step22ResizeSnapshotExample,
    files: {
      layoutSchemaTs: s22LayoutSchemaRaw,
      viewsSchemaTs: s22ViewsSchemaRaw,
      panelsTsx: s22PanelsRaw,
      indexTsx: s22IndexRaw
    }
  }
];

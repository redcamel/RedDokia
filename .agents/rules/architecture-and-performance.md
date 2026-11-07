# RedDokia Architecture, Tactile UX & Zero-Allocation Performance Rules

## 0. Ultimate Vision & North Star (최상위 목표)
- **`RedDokia` (`reddokia`)의 목표는 현대적인 웹 도킹 레이아웃 엔진들(Golden Layout, FlexLayout, Lumino, Dockview, Mosaic) 중 모든 면에서 최고가 되는 것이다.**
  1. **최고의 개발자 경험 (Best-in-Class DX)**: 내부 엔진 상태(`id`, `cachedSize`, `emptyBehavior`, `constraints`)를 강요하지 않고, 순수 뷰 레지스트리(`RedDokiaViewSpec[]`)와 초간결 선언형 재귀 박스/스플릿 스키마(`RedDokiaLayoutSchema`: `type: 'row' | 'col'` 및 `{ views: [...] }`)만으로 어떤 복잡한 레이아웃도 직관적으로 선언할 수 있어야 한다.
  2. **최고의 런타임 성능 (120fps Zero-Allocation)**: Sash 리사이즈, 드래그 히트 테스트, 기하학 솔버 등 모든 고빈도 루프에서 정적 `TypedArray`와 재사용 버퍼만 사용하여 GC 멈춤(Jank) 없는 120fps Direct-DOM 반응성을 보장한다.
  3. **최고의 촉각 UX 및 상태 보존 (Zero-Unmount & Tactile UX)**: 평탄화 오버레이 레이어(Flattened View Layer)로 어떤 분할·도킹 이동에서도 WebGPU/3D 캔버스와 에디터 인스턴스의 React 언마운트가 절대 발생하지 않아야 한다.

## 1. Naming & Package Conventions (`RedDokia` / `reddokia`)
- **패키지명 및 번들**: 패키지 이름은 `reddokia`이며, 빌드 산출물은 `dist/reddokia.js` (ESM), `dist/reddokia.umd.cjs` (UMD, 글로벌 `RedDokia`), `dist/style.css`, `dist/index.d.ts`로 고정한다.
- **심볼 프리픽스**: 모든 공개 인터페이스와 컴포넌트는 `RedDokia*` 프리픽스(`RedDokiaWorkbench`, `RedDokiaController`, `RedDokiaTheme`, `RedDokiaViewSpec`, `RedDokiaLayoutSchema`, `RedDokiaSplitSchema`, `RedDokiaGroupSchema`, `RedDokiaLayoutState`, `RedDokiaFloatingGroup`, `RedDokiaLayoutPreset`, `RedDokiaCommandItem`, `RedDokiaResizeEvent`)를 사용한다. 레거시 `FlexDock*` 또는 `WEBSTORM_THEMES` 별칭은 사용하지 않는다.

## 2. Two-Tier Layout Schema, Dynamic Views, Group Operations & Persistence (`../../src/types/index.ts`, `src/core/treeOps.ts`)
- **사용자 정의 스키마 (`RedDokiaLayoutSchema`) vs 런타임 정규화 트리 (`SplitNode`) 분리**:
  - 사용자는 `type: 'row' | 'col'`, `children`, `{ views: ['...'], activeView, size, minSize, maxSize, snap, edgeSlot, centerStage }`만 선언한다.
  - `compileLayoutSchema(schema)`가 노드 ID(`root-split`, `split-editors`, `group-editor-1` 등), `cachedSize`, `emptyBehavior`, `isCenterRootGroup`, `constraints`를 자동으로 채워 런타임 `SplitNode` 트리로 컴파일한다.
- **Dynamic Views & Runtime Metadata (`SPEC 01`)**:
  - `controller.openView(viewId, options)`를 통해 `templateId` 복제 기반의 무제한 동적 탭 인스턴스 생성과 `params` 주입을 지원하며, `RedDokiaLayoutState.runtimeViews`에 원자적으로 저장한다.
  - 동적 탭이 닫힐 때는 `pruneClosedDynamicViews`가 마운트되지 않은 동적 뷰(그리드 및 플로팅 포함)의 런타임 패치와 DOM 참조를 자동으로 회수한다.
- **Dynamic EdgeSlot & Root-Level Edge Split (`SPEC 04`)**:
  - 초기 `defaultLayout` 스키마에 정의되지 않은 Edge 슬롯이라도 런타임에 `dockViewToEdgeSlotInTree`가 동적으로 생성·부착한다.
  - `hitTestDockTarget`은 `1순위: edge-slot` → `2순위: root-zone (최외곽 8px, 상단 5px)` → `3순위: tab-bar` → `4순위: group-zone`의 엄격한 우선순위로 동작하며, `dockViewToRootEdgeInTree`로 워크벤치 전체 폭/높이 분할을 수행한다.
- **Group-Level Drag, Swap & Split (`SPEC 08`)**:
  - 개별 탭뿐만 아니라 그룹 헤더의 `GripVertical` 핸들을 드래그하여 그룹 전체(`views[]` + `activeViewId`)를 이동·분할·맞교환할 수 있다.
  - `swapGroupsInTree(root, sourceGroupId, targetGroupId)`는 각 그룹 자리가 가진 구조적 슬롯 정체성(`edgeSlot`, `isCenterRootGroup`, `emptyBehavior`, `size`, `constraints`)을 보존한 채 내부 `views`와 `activeViewId`만 원자적으로 맞교환한다.
  - `dockGroupToTargetInTree` 및 `dockGroupToRootEdgeInTree`는 자기 자신(`sourceGroupId === targetGroupId`)으로의 드롭을 No-op으로 즉시 가드한다.
- **Storage Versioning & Tree Reconciliation (`SPEC 05`)**:
  - `storageVersion` 불일치 시 구버전 `localStorage` 캐시를 즉시 폐기하고, 버전 일치 시에도 `reconcileRestoredTree(root, validViewIds, fallbackFactory)`를 통해 삭제된 고아 뷰(Orphan View) ID를 자동 정화한다.

## 3. Zero-Allocation Hot Path Rules (`../../src/core/geometrySolver.ts`, `src/core/sashResizeController.ts`, `src/core/hitTester.ts`, `src/components/RedDokiaWorkbench.tsx`)
- **Static Scratch TypedArrays & Dual-Slot Sash Controller (`SPEC 09` & `SPEC 11`)**:
  - 트리 순회 시 활성 자식 계산 및 크기 배분은 `_scratchCollapsedFlags` (`Uint8Array`), `_scratchMinSizes` (`Float64Array`), `_scratchMaxSizes` (`Float64Array`), `_scratchAllocatedSizes` (`Float64Array`)를 트리 깊이(`depth * SCRATCH_STRIDE + index`) 오프셋으로 인덱싱하여 계산한다.
  - 다중 형제 Cascade Push Sash 리사이징은 `../../src/core/sashResizeController.ts`의 `prepareSashAxisSession` 및 `applySashAxisDelta`로 분리되어 있으며, 2D 교차점 (X축 + Y축 동시 드래그) 시 버퍼 덮어쓰기가 발생하지 않도록 `2 * MAX_CASCADE_CHILDREN` 크기의 독립 정적 슬롯 (`axisSlot: 0 | 1`)을 사용한다.
  - 고빈도 실행 구간에서 `Array.prototype.filter`, `map`, `slice`, `reduce`, `forEach` 및 `Object.entries` 사용을 금지하고 인덱스 기반 `for` 루프 또는 `for..in` 루프를 사용한다.
- **In-Place Geometry Mutation, Island Gap & 2D Sash Intersections (`SPEC 09`)**:
  - `solveLayoutGeometry(rootNode, viewportRect, targetBuffer, maximizedGroupId, islandGap)` 호출 시 `targetBuffer`가 전달되면 `nodeRects`, `groupRects`, `viewRects`, `sashes`, `intersections` 내부의 기존 객체를 재사용하여 프로퍼티만 갱신한다.
  - 직교하는 가로/세로 Sash가 만나는 T자/십자(+) 꼭짓점은 `targetBuffer.intersections` (`SashIntersectionGeometry[]`)에 Zero-Allocation으로 계산되며, 12×12px 히트박스 드래그로 상하좌우 4분할 패널을 동시에 120fps 리사이즈하거나 더블클릭으로 두 축을 동시에 균등 분할(`equalizeSplit`)할 수 있다.
  - `islandGap` 인셋 또한 렌더러가 아닌 `solveLayoutGeometry` 내부에서 직접 계산하여 Direct-DOM Fast-Path와 React 렌더 패스의 픽셀 좌표를 100% 일치시킨다.
- **Zero-Allocation `onViewResize`**:
  - 뷰의 픽셀 크기(`width`, `height`)가 실제로 변경되었을 때만 정적 `_sharedResizeEvent` (`RedDokiaResizeEvent`)의 프로퍼티를 갱신하여 `onViewResize` 콜백을 호출한다.

## 4. Modular Workbench UI, Floating Portals & Layout Invariants (`../../src/components`)
- **5-Way Subcomponent Modularization (`SPEC 03`)**:
  - `RedDokiaWorkbench.tsx`는 코어 도킹/포털/Sash 오케스트레이션에 집중하며, 주변 크롬 UI는 `WorkbenchTopBar.tsx`, `WorkbenchEdgeBar.tsx`, `WorkbenchStatusBar.tsx`, `TabContextMenu.tsx`, `CommandPaletteModal.tsx` 5개 독립 서브컴포넌트로 분리하여 패키지 루트 (`../../src/index.ts`)에서 함께 export한다.
- **Tab States, Badges, Theme Tokens & Overflow UX (`SPEC 02` & `SPEC 07`)**:
  - `dirty` (`●` 인디케이터, 호버 시 `X` 전환), `pinned` (좌측 고정 영역 정렬, 닫기/휠클릭 차단, 다른 탭 닫기 시 보호, 일반 탭과 드래그 영역 분리), `onBeforeCloseView` 닫기 취소 가드를 지원한다.
  - 메인 그룹 탭에서도 `v.badge`를 렌더링하며, `activeTheme.tabActiveBg` / `tabInactiveBg` / `accent` / `textMain` / `textMuted` 등 모든 `RedDokiaTheme` 토큰을 실제 DOM 스타일에 100% 바인딩한다.
  - 탭 과밀 시 우측 오버플로우 드롭다운(`▾` + 탭 개수 배지)으로 전체 탭 검색·전환·고정·닫기를 지원하고, 활성 탭 변경 시 `scrollIntoView`로 자동 스크롤한다.
- **Direct-DOM Smart Dock Preview HUD (`SPEC 08`)**:
  - 드래그 중 `dropPreviewDomRef` 내부의 `dropPreviewLabelDomRef` 텍스트만 Direct-DOM으로 갱신하여 타겟 영역 및 분할 후 예상 픽셀 크기(`예: 우측 분할 (480 × 740 px)`, `그룹 맞교환 (Swap)`)를 Zero-Allocation으로 표시한다.
- **100% Zero-Unmount Floating Panels (`SPEC 10`)**:
  - 탭을 플로팅 창으로 분리(`controller.floatView` 또는 우클릭 메뉴 / `Alt + F`)하거나 다시 도킹 그리드로 합칠 때, 뷰 컴포넌트를 플로팅 DOM 내부로 옮기지 않고 **단일 평탄화 뷰 포털 레이어**에서 좌표와 쌍(Pair) `zIndex`(`프레임: 30 + zOrder * 2`, `뷰: 31 + zOrder * 2`, 일반 그리드 뷰: `10`)만 투영하여 **React 언마운트 0회**와 다중 플로팅 창 중첩 순서를 완벽히 보장한다.
- **Keyboard Navigation & WAI-ARIA Accessibility (`SPEC 11`)**:
  - `enableShortcuts` 활성화 시(단, `input`/`textarea`/`select`/`isContentEditable` 포커스 시 제외) `Alt + ]` / `Alt + [` (활성 그룹 내 다음/이전 탭 순환), `Alt + W` (활성 탭 닫기), `Alt + F` (활성 탭 플로팅 분리) 단축키를 지원하며, 탭바(`role="tablist"`), 탭(`role="tab"`, `aria-selected`), 뷰(`role="tabpanel"`), Sash(`role="separator"`)에 표준 WAI-ARIA 속성을 부여한다.
- **Extensibility Slots (`SPEC 02` & `SPEC 03`)**:
  - `renderGroupHeaderActions`, `getTabContextMenuItems`, `renderTopBarRight`, `renderStatusBarRight`, `renderEmptyCenter` 슬롯을 통해 호스트 앱의 커스텀 UI 확장을 지원한다.
- **Protected CenterStage**: `isCenterStage` 및 `isCenterRootGroup` 노드는 모든 문서 탭이 닫혀도 절대 `collapsed: true`가 되거나 트리에서 제거(Prune)되지 않는다.
- **Recursive Min/Max Constraints**: `getEffectiveMinSize(node)`를 통해 하위 `SplitNode`의 유효 최소 크기를 재귀 합산하고 `maxSize` 상한선을 적용하여 깊은 분할 트리에서도 패널 찌그러짐을 방지한다.
- **Embedded Mode**: `showTopBar`, `showEdgeBars`, `showStatusBar`, `enableShortcuts` Props로 앱 셸 노출 여부를 제어할 수 있어야 한다.

## 5. Lean Core & Anti-Overengineering Rules (오버스펙 경계 원칙)
- **본질 집중**: `RedDokia`은 **"빠르고 정확한 화면 분할(Split) + 5-Zone/5-Edge/Tab-Bar/Group 도킹(Dock) + Zero-Unmount 그리드/플로팅 뷰 상태 보존"**이라는 도킹 레이아웃 본질에만 집중한다.
- **불필요한 기능 추가 금지**: 사용자가 명시적으로 요청하지 않은 부가 UI(임시 모달, 폰트 스케일러 위젯, 멀티 모니터 외부 브라우저 팝아웃 등)를 임의로 추가하지 않는다.
- **경량성 유지**: `../../src/core`는 외부 런타임 의존성 없는 순수 TypeScript로 유지한다.

## 6. Modern Toolchain & Verification Discipline
- **Vite 8 & TypeScript 5.9**: `../../vite.config.ts` 및 `vite.lib.config.ts`에서 `import.meta.dirname`을 사용하고, TypeDoc 호환성을 위해 `typescript@^5.9.3`을 유지한다.
- **패키지 스크립트**: `../../package.json`의 스크립트는 `dev`, `build`, `build:lib`, `build:docs` 4개로 간결하게 유지한다.

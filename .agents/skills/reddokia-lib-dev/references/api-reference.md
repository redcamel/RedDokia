# RedDokia (`reddokia`) Library API Reference

## 1. `<RedDokiaWorkbench />` Props & Ref (`RedDokiaController`)

`RedDokiaWorkbench`는 `React.forwardRef<RedDokiaController, RedDokiaWorkbenchProps>`로 구현되어 선언적 Props와 명령형 Ref 제어를 모두 지원합니다.

### 주요 Props (`RedDokiaWorkbenchProps`)
- `views: RedDokiaViewSpec[] | Record<string, RedDokiaViewSpec>`: 워크벤치에 등록할 뷰 레지스트리 배열 (`RedDokiaViewSpec[]` 권장). 각 항목에 `id`, `title`, `icon`, `badge`, `closable`, `dirty`, `pinned`, `params`, `component`를 선언.
- `defaultLayout: RedDokiaLayoutSchema`: 선언형 재귀 박스/스플릿 트리 스키마 (`type: 'row' | 'col'` 및 `{ views: [...], activeView, size, minSize, snap, edgeSlot }`).
- `renderView?: (props: RedDokiaViewRenderProps) => React.ReactNode`: 개별 뷰에 `component`가 지정되지 않았을 때 사용할 선택적 fallback 렌더러 (`params` 포함 전달)
- `renderEmptyCenter?: (props: RedDokiaEmptyCenterRenderProps) => React.ReactNode`: 중앙 문서 그룹의 모든 탭이 닫혔을 때 표시할 빈 스테이지 UI
- `renderGroupHeaderActions?: (props: RedDokiaGroupHeaderRenderProps) => React.ReactNode`: 각 탭 그룹 헤더 우측 영역에 렌더링할 커스텀 액션 버튼 슬롯 (`SPEC 02`)
- `renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode`: 상단 헤더 바 우측 영역 확장 슬롯 (`SPEC 03`)
- `renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode`: 하단 상태바 우측 영역 확장 슬롯 (`SPEC 03`)
- `getTabContextMenuItems?: (props: RedDokiaTabContextMenuProps) => RedDokiaTabContextMenuItem[]`: 탭 우클릭 컨텍스트 메뉴 하단에 추가할 커스텀 항목 생성 콜백 (`SPEC 02`)
- `onBeforeCloseView?: (viewId: string, viewSpec?: RedDokiaViewSpec) => boolean | void`: 탭 닫기 전 호출되는 가드 콜백 (`false` 반환 시 닫기 취소, `SPEC 02`)
- `showTopBar?: boolean` / `showEdgeBars?: boolean` / `showStatusBar?: boolean` / `enableShortcuts?: boolean`: 쉘 UI 및 단축키 노출 여부 제어
- `themes?: Record<string, RedDokiaTheme>` / `defaultThemeId?: string`: 테마 맵 및 초기 테마 ID
- `storageKey?: string` / `storageVersion?: string | number`: `localStorage` 자동 저장 키 및 스키마 버전 (`SPEC 05`)
- `presets?: RedDokiaLayoutPreset[]` / `commands?: RedDokiaCommandItem[]`: 레이아웃 프리셋 및 커맨드 팔레트 명령어
- `onLayoutChange?: (state: RedDokiaLayoutState) => void`: 레이아웃 상태 변경 콜백
- `onViewResize?: (event: RedDokiaResizeEvent) => void`: Zero-Allocation 120fps 뷰포트 리사이즈 콜백

### 명령형 컨트롤러 (`RedDokiaController`)
- `openView(viewId, targetGroupOrOptions?)`: 정적 뷰를 열거나, `RedDokiaOpenViewOptions` (`{ templateId, targetGroupId, title, icon, badge, dirty, pinned, params, component }`)로 런타임 동적 뷰 인스턴스를 생성/활성화 (`SPEC 01`)
- `updateView(viewId, patch)`: 열려 있는 뷰의 메타데이터(`title`, `icon`, `badge`, `dirty`, `pinned`, `params` 등)를 실시간 패치 (`SPEC 01`)
- `togglePinView(viewId)`: 특정 탭의 고정(`pinned`) 상태를 토글하고 그룹 좌측 고정 영역으로 자동 정렬 (`SPEC 02`)
- `setViewDirty(viewId, dirty)`: 특정 탭의 미저장(`dirty: ●`) 상태를 변경 (`SPEC 02`)
- `closeView(viewId)`: 특정 뷰 탭을 닫고 트리를 정규화 (`closable: false`, `pinned: true`, `onBeforeCloseView` 가드 준수)
- `activateView(viewId)`: 특정 뷰 탭으로 포커스 이동
- `splitGroup(groupId, direction)`: 그룹을 가로(`horizontal`) 또는 세로(`vertical`)로 분할
- `swapGroups(sourceGroupId, targetGroupId)`: 두 그룹의 구조적 슬롯(`edgeSlot`, `isCenterRootGroup`)은 유지한 채 내부 탭 목록과 활성 탭을 맞교환 (`SPEC 08`)
- `floatView(viewId, rect?)`: 특정 뷰 탭을 도킹 트리에서 분리하여 100% Zero-Unmount 플로팅 윈도우(`RedDokiaFloatingGroup`)로 띄움 (`SPEC 10`)
- `dockViewToGroup(viewId, targetGroupId, zone)`: 뷰를 대상 그룹의 5-Zone(`center`, `left`, `right`, `top`, `bottom`)으로 도킹 (플로팅 뷰 재도킹 포함)
- `dockViewToEdge(viewId, slot)`: 뷰를 5개 Edge 슬롯(`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom`)에 도킹
- `toggleGroupCollapse(groupId)` / `toggleEdgeSlot(slot)` / `toggleMaximizeGroup(groupId?)` / `equalizeSplit(splitId)` / `resetLayout()` / `setTheme(themeId)` / `openCommandPalette()`
- `exportLayoutJson()` / `importLayoutJson(json)` / `getLayoutState()`

## 2. Core Functions & Exported Subcomponents
- `compileLayoutSchema(schema)`: 선언형 `RedDokiaLayoutSchema`를 런타임 `SplitNode` 트리로 컴파일
- `dockViewToRootEdgeInTree(root, viewId, zone, defaultRole, fallbackFactory)`: 워크벤치 최외곽 테두리(`left`, `right`, `top`, `bottom`) 전체 분할 도킹 (`SPEC 04`)
- `swapGroupsInTree(root, sourceGroupId, targetGroupId)`: 두 그룹의 슬롯 정체성을 보존하며 탭 목록/활성 탭을 원자적으로 맞교환 (`SPEC 08`)
- `dockGroupToTargetInTree(root, sourceGroupId, targetGroupId, zone)` / `dockGroupToRootEdgeInTree(root, sourceGroupId, zone, fallbackFactory)`: 그룹 전체 탭 묶음을 타겟 영역 또는 최외곽 루트 경계로 이동·분할 (`SPEC 08`)
- `reconcileRestoredTree(root, validViewIds, fallbackFactory)`: 복원된 트리에서 고아 뷰(Orphan View) 제거 및 재정규화 (`SPEC 05`)
- `solveLayoutGeometry` / `createSolvedGeometryBuffer` (`intersections: SashIntersectionGeometry[]` 포함, `SPEC 09`)
- `prepareSashAxisSession` / `applySashAxisDelta`: 1D Sash 및 2D Corner Sash 공용 Zero-Allocation Cascade Push 리사이즈 컨트롤러 (`SPEC 09` & `SPEC 11`)
- `hitTestDockTarget` / `createDockHitTargetBuffer`
- 독립 서브컴포넌트 (`SPEC 03`): `WorkbenchTopBar`, `WorkbenchEdgeBar`, `WorkbenchStatusBar`, `TabContextMenu`, `CommandPaletteModal`, `ViewIcon`

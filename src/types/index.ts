import type React from 'react';

/**
 * 분할 컨테이너(`SplitNode`)의 배치 방향
 * - `'horizontal'`: 자식 노드를 좌우(가로)로 배치
 * - `'vertical'`: 자식 노드를 상하(세로)로 배치
 */
export type LayoutOrientation = 'horizontal' | 'vertical';

/**
 * 4-Corner + Bottom 외곽 도킹 슬롯 위치
 */
export type EdgeSlot = 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom' | 'bottom';

/**
 * 그룹 노드의 역할 구분
 * - `'document'`: 중앙 편집기/캔버스 영역 문서 그룹
 * - `'tool'`: 사이드바 또는 하단 도구 패널 그룹
 * - `'any'`: 역할 제한 없음
 */
export type GroupRole = 'tool' | 'document' | 'any';

/**
 * 그룹 내 모든 탭이 닫혔을 때의 처리 방식
 * - `'keep'`: 빈 그룹 컨테이너를 트리에서 유지 (`CenterStage` 보호 그룹 등)
 * - `'prune'`: 탭이 0개가 되면 정규화(`normalizeTree`) 단계에서 트리에서 제거
 */
export type EmptyBehavior = 'keep' | 'prune';

/**
 * 리사이즈 및 공간 배분 시 우선순위
 */
export type ConstraintPriority = 'fixed' | 'high' | 'normal';

/**
 * 그룹 내부 5-Zone 드래그 앤 드롭 도킹 영역
 */
export type DockZone = 'center' | 'left' | 'right' | 'top' | 'bottom';

/**
 * 평탄화된 뷰포트 절대 좌표 사각형(px 단위)
 */
export interface Rect {
  /** 상단 오프셋 (px) */
  top: number;
  /** 좌측 오프셋 (px) */
  left: number;
  /** 너비 (px) */
  width: number;
  /** 높이 (px) */
  height: number;
}

/**
 * 레이아웃 노드의 최소/최대 크기 및 스냅(Snap-to-Close) 제약 조건
 */
export interface NodeConstraints {
  /** 최소 보장 크기 (px) */
  minSize?: number;
  /** 최대 제한 크기 (px) */
  maxSize?: number;
  /** 수평 분할(`orientation: 'horizontal'`) 부모 안에 배치될 때 우선 적용되는 최소 폭 (px, SPEC 42) */
  minWidth?: number;
  /** 수평 분할(`orientation: 'horizontal'`) 부모 안에 배치될 때 우선 적용되는 최대 폭 (px, SPEC 42) */
  maxWidth?: number;
  /** 수직 분할(`orientation: 'vertical'`) 부모 안에 배치될 때 우선 적용되는 최소 높이 (px, SPEC 42) */
  minHeight?: number;
  /** 수직 분할(`orientation: 'vertical'`) 부모 안에 배치될 때 우선 적용되는 최대 높이 (px, SPEC 42) */
  maxHeight?: number;
  /** 공간 배분 우선순위 */
  priority?: ConstraintPriority;
  /** 최소 크기 이하로 Sash 드래그 시 자동으로 접힘(Collapse) 처리할지 여부 */
  snap?: boolean;
  /** 뷰포트 리사이즈 시 비례 확대/축소하지 않고 현재 픽셀 크기(size)를 고정 유지할지 여부 (Sash 수동 드래그는 정상 허용, SPEC 46) */
  fixed?: boolean;
}

/**
 * 탭 바(Tab Header)와 뷰 목록을 보유하는 리프(Leaf) 그룹 노드
 */
export interface GroupNode {
  /** 고유 그룹 식별자 */
  id: string;
  /** 노드 타입 (`'group'`) */
  type: 'group';
  /** 부모 분할 축 내에서의 크기 가중치 또는 픽셀 크기 */
  size: number;
  /** 패널이 접히기 직전의 마지막 크기 (복원 시 사용) */
  cachedSize?: number;
  /** 패널 접힘 상태 여부 */
  collapsed?: boolean;
  /** 그룹의 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  role?: GroupRole;
  /**
   * 중앙 편집기 루트 보호 그룹 여부.
   * `true`일 경우 모든 탭이 닫혀도 절대 접히거나 제거되지 않습니다.
   */
  isCenterRootGroup?: boolean;
  /** 빈 그룹이 되었을 때 유지(`'keep'`)할지 제거(`'prune'`)할지 여부 */
  emptyBehavior?: EmptyBehavior;
  /** 연동된 EdgeBar 슬롯 위치 */
  edgeSlot?: EdgeSlot;
  /** 크기 제약 및 스냅 설정 */
  constraints?: NodeConstraints;
  /** 그룹에 속한 뷰 ID 배열 (탭 순서대로 정렬) */
  views: string[];
  /** 현재 화면에 활성화된 탭의 뷰 ID */
  activeViewId: string | null;
  /**
   * 그룹 상단 탭 헤더바 표시 여부 (SPEC 61, 기본값: `true`).
   * `false`로 설정하면 36px 탭 바를 숨기고 뷰 콘텐츠에 그룹 전체 높이를 100% 할당합니다.
   */
  showHeader?: boolean;
  /**
   * 그룹 잠금 여부 (SPEC 61, 기본값: `false`).
   * `true`로 설정하면 외부 탭 드롭 병합/분할로부터 이 그룹의 구조를 보호합니다.
   */
  locked?: boolean;
}

/**
 * 자식 노드들을 가로(`horizontal`) 또는 세로(`vertical`)로 분할 배치하는 컨테이너 노드
 */
export interface SplitNode {
  /** 고유 분할 노드 식별자 */
  id: string;
  /** 노드 타입 (`'split'`) */
  type: 'split';
  /** 분할 배치 방향 (`'horizontal'` | `'vertical'`) */
  orientation: LayoutOrientation;
  /** 부모 분할 축 내에서의 크기 가중치 */
  size: number;
  /** 접히기 직전의 캐시된 크기 */
  cachedSize?: number;
  /** 전체 서브트리 접힘 여부 */
  collapsed?: boolean;
  /** 중앙 편집기 스테이지 컨테이너 보호 여부 */
  isCenterStage?: boolean;
  /** 크기 제약 조건 */
  constraints?: NodeConstraints;
  /** 자식 레이아웃 노드 배열 (`SplitNode` 또는 `GroupNode`) */
  children: LayoutNode[];
}

/**
 * 레이아웃 트리를 구성하는 단일 노드 유니온 타입
 */
export type LayoutNode = GroupNode | SplitNode;

/**
 * 현대적 선언형 레이아웃 스키마의 탭 그룹(Tabset) 정의 인터페이스.
 * 내부 엔진 필드(`id`, `cachedSize`, `emptyBehavior` 등)를 생략하고 핵심 배치 데이터만 선언합니다.
 */
export interface RedDokiaGroupSchema {
  /** 선택적 그룹 ID (생략 시 자동 생성) */
  id?: string;
  /** 노드 구분 (생략 가능, `views` 배열이 있으면 그룹으로 자동 인식) */
  type?: 'group' | 'tabset';
  /** 그룹의 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  role?: GroupRole;
  /** 그룹에 마운트할 뷰 ID 목록 (탭 순서) */
  views: string[];
  /** 초기 활성 탭 뷰 ID (`activeViewId`의 단축 별칭, 생략 시 `views[0]` 자동 선택) */
  activeView?: string | null;
  /** 초기 활성 탭 뷰 ID (생략 시 `views[0]` 자동 선택) */
  activeViewId?: string | null;
  /** 부모 분할 축 내 크기 비율/가중치 (기본값: `300`) */
  size?: number;
  /** 부모 분할 축 내 크기 가중치 (`size`의 직관적 별칭) */
  weight?: number;
  /** 최소 보장 크기 (px) */
  minSize?: number;
  /** 최대 제한 크기 (px) */
  maxSize?: number;
  /** 수평 분할에서 우선 적용되는 최소 폭 (px, SPEC 42) */
  minWidth?: number;
  /** 수평 분할에서 우선 적용되는 최대 폭 (px, SPEC 42) */
  maxWidth?: number;
  /** 수직 분할에서 우선 적용되는 최소 높이 (px, SPEC 42) */
  minHeight?: number;
  /** 수직 분할에서 우선 적용되는 최대 높이 (px, SPEC 42) */
  maxHeight?: number;
  /** 최소 크기 이하로 Sash를 당겼을 때 자동 접힘(Auto-Snap Collapse) 허용 여부 */
  snap?: boolean;
  /** 뷰포트 리사이즈 시 비례 확대/축소하지 않고 현재 픽셀 크기(size)를 고정 유지할지 여부 (SPEC 46) */
  fixed?: boolean;
  /** 초기에 접힌 상태로 시작할지 여부 (기본값: `false`) */
  collapsed?: boolean;
  /** 외곽 EdgeBar 슬롯 연동 위치 (`'left-top'`, `'left-bottom'`, `'right-top'`, `'right-bottom'`, `'bottom'`) */
  edgeSlot?: EdgeSlot;
  /** 중앙 보호 스테이지 그룹 여부 (`true` 시 모든 탭이 닫혀도 영역 유지) */
  centerStage?: boolean;
  /** 그룹 상단 탭 헤더바 표시 여부 (`false` 시 36px 탭 헤더를 숨기는 Headerless Chrome 모드, SPEC 61) */
  showHeader?: boolean;
  /** 외부 탭 드롭 병합/분할로부터 그룹을 보호하는 잠금 여부 (SPEC 61) */
  locked?: boolean;
}

/**
 * 현대적 선언형 레이아웃 스키마의 분할(Row / Column) 컨테이너 정의 인터페이스.
 */
export interface RedDokiaSplitSchema {
  /** 선택적 분할 노드 ID (생략 시 자동 생성) */
  id?: string;
  /** 분할 배치 타입 (`'row'` = 좌우 가로 배치, `'col'` = 상하 세로 배치, `'split'` = `orientation` 참조) */
  type: 'row' | 'col' | 'split';
  /** `type: 'split'`일 때의 분할 방향 (`'row'` | `'col'` 사용 시 생략 가능) */
  orientation?: LayoutOrientation;
  /** 부모 분할 축 내 크기 비율/가중치 (기본값: `1000`) */
  size?: number;
  /** 부모 분할 축 내 크기 가중치 (`size`의 직관적 별칭) */
  weight?: number;
  /** 최소 보장 크기 (px) */
  minSize?: number;
  /** 최대 제한 크기 (px) */
  maxSize?: number;
  /** 수평 분할에서 우선 적용되는 최소 폭 (px, SPEC 42) */
  minWidth?: number;
  /** 수평 분할에서 우선 적용되는 최대 폭 (px, SPEC 42) */
  maxWidth?: number;
  /** 수직 분할에서 우선 적용되는 최소 높이 (px, SPEC 42) */
  minHeight?: number;
  /** 수직 분할에서 우선 적용되는 최대 높이 (px, SPEC 42) */
  maxHeight?: number;
  /** 최소 크기 이하로 Sash를 당겼을 때 자동 접힘(Auto-Snap Collapse) 허용 여부 */
  snap?: boolean;
  /** 뷰포트 리사이즈 시 비례 확대/축소하지 않고 현재 픽셀 크기(size)를 고정 유지할지 여부 (SPEC 46) */
  fixed?: boolean;
  /** 초기에 접힌 상태로 시작할지 여부 */
  collapsed?: boolean;
  /** 중앙 보호 스테이지 컨테이너 여부 */
  centerStage?: boolean;
  /** 자식 레이아웃 노드 배열 (`RedDokiaSplitSchema` 또는 `RedDokiaGroupSchema`) */
  children: RedDokiaLayoutNodeSchema[];
}

/**
 * 선언형 레이아웃 스키마 노드 유니온 타입
 */
export type RedDokiaLayoutNodeSchema = RedDokiaSplitSchema | RedDokiaGroupSchema | LayoutNode;

/**
 * `<RedDokiaWorkbench defaultLayout={...} />`에 전달하는 최상위 레이아웃 스키마 타입
 */
export type RedDokiaLayoutSchema = RedDokiaSplitSchema | SplitNode;

/**
 * 기하학 솔버(`solveLayoutGeometry`)가 계산한 개별 그룹의 픽셀 좌표 및 상태
 */
export interface GroupGeometry extends Rect {
  /** 그룹이 최종적으로 화면에서 숨겨졌는지(접혔는지) 여부 */
  collapsed: boolean;
  /** Slide-Over Edge Drawer 오버레이 상태로 열려 있는지 여부 (SPEC 34) */
  drawer?: boolean;
  /** 원본 그룹 노드 참조 */
  node: GroupNode;
}

/**
 * 기하학 솔버가 계산한 개별 뷰 컨텐츠 영역(탭 헤더를 제외한 순수 컨텐츠 영역)의 픽셀 좌표
 */
export interface ViewGeometry extends Rect {
  /** 현재 뷰가 속한 부모 그룹 ID */
  groupId: string;
  /** 현재 활성 탭으로서 화면에 표시되는지 여부 */
  visible: boolean;
  /** 플로팅(Floating) 창에 속한 활성 뷰인지 여부 */
  floating?: boolean;
  /** Slide-Over Edge Drawer에 속한 활성 뷰인지 여부 (SPEC 34) */
  drawer?: boolean;
  /** 플로팅 창일 때의 포커스 스태킹 순서 가중치 */
  zOrder?: number;
}

/**
 * 인접한 두 분할 자식 노드 사이에 생성되는 리사이즈 핸들(Sash)의 기하학 정보
 */
export interface SashGeometry {
  /** 고유 Sash ID */
  id: string;
  /** 부모 `SplitNode` ID */
  splitId: string;
  /** 부모 분할 방향 */
  orientation: LayoutOrientation;
  /** Sash 이전(좌측 또는 상단) 자식 노드 ID */
  beforeId: string;
  /** Sash 이후(우측 또는 하단) 자식 노드 ID */
  afterId: string;
  /** Sash 히트 영역의 절대 픽셀 좌표 */
  rect: Rect;
}

/**
 * 수평 분할 Sash(세로선)와 수직 분할 Sash(가로선)가 직교하여 만나는 2D 코너 리사이즈 핸들 정보
 */
export interface SashIntersectionGeometry {
  /** 교차점 고유 ID */
  id: string;
  /** 좌우 분할을 담당하는 수평(`orientation: 'horizontal'`) Sash 참조 */
  horizSash: SashGeometry;
  /** 상하 분할을 담당하는 수직(`orientation: 'vertical'`) Sash 참조 */
  vertSash: SashGeometry;
  /** 교차점 히트 박스의 절대 픽셀 좌표 (14x14px) */
  rect: Rect;
}

/**
 * 그리드 밖으로 분리(Detach)되어 워크벤치 상단에 떠 있는 Zero-Unmount 플로팅 그룹 상태
 */
export interface RedDokiaFloatingGroup {
  /** 플로팅 그룹 고유 ID */
  id: string;
  /** 플로팅 창 상단 좌표 (워크벤치 컨테이너 상대 px) */
  top: number;
  /** 플로팅 창 좌측 좌표 (px) */
  left: number;
  /** 플로팅 창 너비 (px) */
  width: number;
  /** 플로팅 창 높이 (px) */
  height: number;
  /** 플로팅 창에 포함된 뷰 ID 목록 */
  views: string[];
  /** 현재 활성 탭 뷰 ID */
  activeViewId: string | null;
  /** 포커스 스태킹 순서 가중치 */
  zOrder: number;
  /** 플로팅 창을 헤더만 남기고 접은(Roll-up / Shade) 상태 여부 (SPEC 47) */
  collapsed?: boolean;
  /** 플로팅 창을 스테이지 전체 크기로 최대화한 상태 여부 (SPEC 47) */
  maximized?: boolean;
  /** 최대화 해제 시 복원할 이전 플로팅 창 좌표 및 크기 (SPEC 47) */
  restoreRect?: Rect;
}

/**
 * 멀티 모니터 분리용 네이티브 브라우저 팝아웃 윈도우(`window.open` Portal) 상태 (SPEC 20 & SPEC 63)
 */
export interface RedDokiaPopoutWindow {
  /** 팝아웃 OS 창 인스턴스 불변 식별자 (다중 탭 중 첫 번째 탭이 닫혀도 OS 창이 재부팅되지 않도록 유지, SPEC 65) */
  id?: string;
  /** 현재 팝아웃 창에 활성화된 대표 뷰 ID */
  viewId: string;
  /** 다중 탭 팝아웃 시 창 내부에 포함된 전체 탭 뷰 ID 목록 (SPEC 63) */
  views?: string[];
  /** 초기 창 너비 (px) */
  width: number;
  /** 초기 창 높이 (px) */
  height: number;
}
export interface SolvedGeometry {
  /** 모든 트리 노드(`SplitNode` + `GroupNode`)의 ID별 사각형 좌표 맵 */
  nodeRects: Record<string, Rect>;
  /** 모든 `GroupNode`의 ID별 사각형 좌표 및 접힘 상태 맵 */
  groupRects: Record<string, GroupGeometry>;
  /** 활성화된 뷰들의 ID별 컨텐츠 영역 좌표 맵 */
  viewRects: Record<string, ViewGeometry>;
  /** 화면에 렌더링할 리사이즈 Sash 목록 */
  sashes: SashGeometry[];
  /** 가로/세로 Sash가 직교하여 만나는 2D 코너 교차점 핸들 목록 */
  intersections: SashIntersectionGeometry[];
}

/**
 * 플로팅 윈도우 8방향 리사이즈 핸들 방향
 */
export type FloatingResizeDirection =
  | 'n'
  | 's'
  | 'e'
  | 'w'
  | 'nw'
  | 'ne'
  | 'sw'
  | 'se';

/**
 * 탭 드래그 앤 드롭 히트 테스트 결과 유형
 */
export type DockHitKind =
  | 'none'
  | 'group-zone'
  | 'edge-slot'
  | 'tab-bar'
  | 'root-zone'
  | 'floating-group'
  | 'tear-off-float';

/**
 * 탭 드래그 중 `hitTestDockTarget`이 계산하는 도킹 타겟 및 프리뷰 사각형 정보
 */
export interface DockHitTarget {
  /** 히트 타겟 종류 (`'none'` | `'group-zone'` | `'edge-slot'` | `'tab-bar'` | `'root-zone'` | `'floating-group'`) */
  kind: DockHitKind;
  /** `'group-zone'`, `'tab-bar'`, 또는 `'floating-group'`일 때 대상 그룹 ID */
  groupId: string | null;
  /** `'group-zone'` 또는 `'root-zone'`일 때 도킹 위치 (`'center'` | `'left'` | `'right'` | `'top'` | `'bottom'`) */
  zone: DockZone | null;
  /** `'edge-slot'`일 때 대상 EdgeBar 슬롯 */
  edgeSlot: EdgeSlot | null;
  /** `'tab-bar'`일 때 탭 헤더 내 목표 삽입 인덱스 */
  tabInsertIndex: number | null;
  /** 화면에 표시할 도킹 가이드 오버레이의 절대 픽셀 사각형 */
  previewRect: Rect;
}

/**
 * Sash 드래그(120fps Direct-DOM) 또는 창 리사이즈로 인해 뷰의 픽셀 크기가 변경될 때 전달되는 이벤트
 */
export interface RedDokiaResizeEvent {
  /** 리사이즈된 뷰 ID */
  viewId: string;
  /** 소속된 그룹 ID */
  groupId: string;
  /** 뷰 컨텐츠 영역 상단 좌표 (px) */
  top: number;
  /** 뷰 컨텐츠 영역 좌측 좌표 (px) */
  left: number;
  /** 뷰 컨텐츠 영역 너비 (px) */
  width: number;
  /** 뷰 컨텐츠 영역 높이 (px) */
  height: number;
}

/**
 * RedDokia 워크벤치 테마 메타데이터 및 선택적 CSS 변수 오버라이드 인터페이스 (SPEC 18: CSS-First Theme Architecture)
 * - 기본 시각 디자인 토큰(`--rd-*`)은 `src/themes/themes.css`의 `[data-reddokia-theme="..."]` 규칙에서 순수 CSS로 정의됩니다.
 * - 지오메트리 연산에 필요한 `islandGap`(숫자 픽셀 간격)과 식별자(`id`, `label`)만 필수이며,
 *   나머지 색상/곡률 프로퍼티는 JS에서 런타임 인라인 CSS 변수 오버라이드가 필요할 때만 선택적으로 지정합니다.
 */
export interface RedDokiaTheme {
  /** 테마 고유 ID (`data-reddokia-theme` 속성값과 매칭) */
  id: string;
  /** 테마 표시 이름 */
  label: string;
  /** 120fps 지오메트리 솔버가 사용하는 아일랜드 패널 간격 (px) */
  islandGap: number;
  /** (선택) 최외곽 쉘 배경색 (`--rd-shell-bg` 오버라이드) */
  shellBg?: string;
  /** (선택) 상단 헤더 및 하단 상태바 배경색 (`--rd-toolbar-bg` 오버라이드) */
  toolbarBg?: string;
  /** (선택) 좌/우 EdgeBar 스트라이프 배경색 (`--rd-stripe-bg` 오버라이드) */
  stripeBg?: string;
  /** (선택) 그룹 탭 헤더 배경색 (`--rd-group-header-bg` 오버라이드) */
  groupHeaderBg?: string;
  /** (선택) 중앙 에디터/컨텐츠 기본 배경색 (`--rd-editor-bg` 오버라이드) */
  editorBg?: string;
  /** (선택) 도구 패널 그룹 배경색 (`--rd-panel-bg` 오버라이드) */
  panelBg?: string;
  /** (선택) 경계선 색상 (`--rd-border` 오버라이드) */
  border?: string;
  /** (선택) 주요 강조 색상 (`--rd-accent` 오버라이드) */
  accent?: string;
  /** (선택) 보조 강조 색상 (`--rd-accent-teal` 오버라이드) */
  accentTeal?: string;
  /** (선택) 기본 텍스트 색상 (`--rd-text-main` 오버라이드) */
  textMain?: string;
  /** (선택) 비활성/보조 텍스트 색상 (`--rd-text-muted` 오버라이드) */
  textMuted?: string;
  /** (선택) 활성 탭 배경색 (`--rd-tab-active-bg` 오버라이드) */
  tabActiveBg?: string;
  /** (선택) 아일랜드 패널 모서리 곡률 (`--rd-island-radius` 오버라이드, 예: `'10px'`) */
  islandRadius?: string;
  /** (선택) UI 기본 산세리프 폰트 스택 (`--rd-font-sans` 오버라이드, SPEC 76) */
  fontSans?: string;
  /** (선택) 코드/수치 모노스페이스 폰트 스택 (`--rd-font-mono` 오버라이드, SPEC 76) */
  fontMono?: string;
  /** (선택) 경고/고정 시맨틱 컬러 (`--rd-color-warning` 오버라이드, SPEC 76) */
  colorWarning?: string;
  /** (선택) 성공/온라인 시맨틱 컬러 (`--rd-color-success` 오버라이드, SPEC 76) */
  colorSuccess?: string;
  /** (선택) 위험/닫기 시맨틱 컬러 (`--rd-color-danger` 오버라이드, SPEC 76) */
  colorDanger?: string;
}

/**
 * 워크벤치에 등록되는 개별 뷰(패널 또는 문서 탭)의 메타데이터 명세
 */
export interface RedDokiaViewSpec<TParams = Record<string, any>> {
  /** 뷰 고유 식별자 */
  id: string;
  /**
   * 동적 인스턴스 뷰일 경우 컴포넌트(`component`/`render`)를 상속받을 원본 템플릿 뷰 ID.
   * 지정 시 `localStorage` 새로고침 복원 후에도 원본 컴포넌트로 안전하게 복원됩니다.
   */
  templateId?: string;
  /** 탭 및 메뉴에 표시될 제목 */
  title: string;
  /** 내장 아이콘 이름 문자열, Lucide 아이콘 컴포넌트, 또는 커스텀 React 아이콘 노드 */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  /** 뷰의 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  defaultRole?: GroupRole;
  /** 메뉴 및 탭 보조 배지 텍스트 또는 숫자 */
  badge?: string | number;
  /** 탭 닫기(`X`) 버튼 허용 여부 (기본값: `true`) */
  closable?: boolean;
  /** 미저장 변경사항(`●` 도트) 표시 여부 (기본값: `false`) */
  dirty?: boolean;
  /** 탭 고정 여부 (`true`일 경우 닫기 버튼이 숨겨지고 일괄 닫기에서 보호됨) */
  pinned?: boolean;
  /** 탭 제목 인라인 이름 변경 허용 여부 (SPEC 33) */
  renamable?: boolean;
  /** 이탤릭체 임시 프리뷰(Preview) 탭 여부 — 다른 프리뷰 오픈 시 교체되며 더블클릭/수정 시 정규 탭으로 승격됨 (SPEC 33) */
  preview?: boolean;
  /** 이 뷰가 활성 탭일 때 호스트 그룹/플로팅 창/드로어가 보장해야 하는 최소 폭 (px, SPEC 42) */
  minWidth?: number;
  /** 이 뷰가 활성 탭일 때 호스트 그룹/플로팅 창/드로어가 허용하는 최대 폭 (px, SPEC 42) */
  maxWidth?: number;
  /** 이 뷰가 활성 탭일 때 호스트 그룹/플로팅 창/드로어가 보장해야 하는 최소 높이 (px, SPEC 42) */
  minHeight?: number;
  /** 이 뷰가 활성 탭일 때 호스트 그룹/플로팅 창/드로어가 허용하는 최대 높이 (px, SPEC 42) */
  maxHeight?: number;
  /**
   * 비활성 백그라운드 탭 상태에서도 초기 부팅 즉시 마운트할지 여부.
   * - `false` (기본값): 탭이 그룹 또는 플로팅 창에서 최초 1회 활성(`activeViewId`)될 때 Lazy Mount한 뒤 언마운트 없이 Keep-Alive 유지
   * - `true`: 그룹에 소속되어 있다면 비활성 탭이더라도 즉시 마운트
   */
  eagerMount?: boolean;
  /** 뷰 컴포넌트에 전달할 커스텀 파라미터 객체 (파일 경로, 엔티티 ID, 카메라 모드 등) */
  params?: TParams;
  /** 이 뷰를 렌더링할 React 컴포넌트 (지정 시 별도 `renderView` 없이 데이터 주입만으로 자동 렌더링) */
  component?: React.ComponentType<RedDokiaViewRenderProps<TParams>>;
  /** 이 뷰를 렌더링할 인라인 렌더 함수 (`component` 대안) */
  render?: (props: RedDokiaViewRenderProps<TParams>) => React.ReactNode;
}

/** `RedDokiaViewSpec`의 선언적 스키마 타입 별칭 */
export type RedDokiaViewSchema<TParams = Record<string, any>> =
  RedDokiaViewSpec<TParams>;

export type RedDokiaThemeId =
  | 'dark'
  | 'light'
  | (string & {});

/**
 * `controller.openView(viewId, options)` 호출 시 전달할 수 있는 동적 뷰 생성 및 배치 옵션.
 */
export interface RedDokiaOpenViewOptions<TParams = Record<string, any>> {
  /** 탭을 열 대상 그룹 ID (생략 시 현재 활성 문서 그룹 또는 CenterStage 그룹) */
  targetGroupId?: string;
  /** 동적 뷰 생성 시 컴포넌트 템플릿으로 삼을 기존 뷰 ID */
  templateId?: string;
  /** 동적 뷰의 탭 제목 (생략 시 기존 뷰 제목 또는 `viewId`) */
  title?: string;
  /** 내장 아이콘 이름 문자열, 컴포넌트, 또는 커스텀 React 아이콘 노드 */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  /** 보조 배지 텍스트 또는 숫자 */
  badge?: string | number;
  /** 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  defaultRole?: GroupRole;
  /** 탭 닫기 허용 여부 */
  closable?: boolean;
  /** 미저장 상태 표시 여부 */
  dirty?: boolean;
  /** 탭 고정 여부 */
  pinned?: boolean;
  /** 탭 제목 인라인 이름 변경 허용 여부 (SPEC 33) */
  renamable?: boolean;
  /** 임시 프리뷰(Preview) 탭으로 열지 여부 — 대상 그룹 내 기존 프리뷰 탭이 있으면 그 자리를 대체함 (SPEC 33) */
  preview?: boolean;
  /** 뷰 최소 폭 (px, SPEC 42) */
  minWidth?: number;
  /** 뷰 최대 폭 (px, SPEC 42) */
  maxWidth?: number;
  /** 뷰 최소 높이 (px, SPEC 42) */
  minHeight?: number;
  /** 뷰 최대 높이 (px, SPEC 42) */
  maxHeight?: number;
  /** 뷰 컴포넌트에 주입할 커스텀 파라미터 */
  params?: TParams;
  /** 동적 뷰 전용 컴포넌트 (`localStorage` 직렬화 복원을 위해서는 `templateId` 권장) */
  component?: React.ComponentType<RedDokiaViewRenderProps<TParams>>;
  /** 동적 뷰 인라인 렌더러 */
  render?: (props: RedDokiaViewRenderProps<TParams>) => React.ReactNode;
}

/**
 * `controller.updateView(viewId, patch)` 및 런타임 동적 뷰 오버레이에 저장되는 메타데이터 패치 타입
 */
export type RedDokiaViewMetadataPatch<TParams = Record<string, any>> = Partial<
  Pick<
    RedDokiaViewSpec<TParams>,
    | 'templateId'
    | 'title'
    | 'icon'
    | 'defaultRole'
    | 'badge'
    | 'closable'
    | 'dirty'
    | 'pinned'
    | 'renamable'
    | 'preview'
    | 'minWidth'
    | 'maxWidth'
    | 'minHeight'
    | 'maxHeight'
    | 'params'
  >
>;

/**
 * `<RedDokiaWorkbench />`가 관리하는 전체 레이아웃 및 UI 상태 스냅샷
 */
export interface RedDokiaLayoutState {
  /** 현재 선택된 테마 ID */
  themeId: string;
  /** 좌/우/하단 EdgeBar 표시 여부 */
  edgeBars: {
    left: boolean;
    right: boolean;
    bottom: boolean;
  };
  /** Slide-Over 오버레이 드로어(Drawer) 모드로 동작할 EdgeSlot 맵 (SPEC 34) */
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;
  /** 하단 상태바 표시 여부 */
  statusBarVisible: boolean;
  /** 현재 포커스된 그룹 ID */
  activeGroupId: string;
  /** 전체 화면(Zen Mode)으로 최대화된 그룹 ID (`null`이면 일반 분할 상태) */
  maximizedGroupId: string | null;
  /** 루트 레이아웃 분할 트리 */
  rootGrid: SplitNode;
  /** 그리드 밖으로 분리된 Zero-Unmount 플로팅 패널 목록 */
  floatingGroups?: RedDokiaFloatingGroup[];
  /** 런타임에 동적 생성되었거나 수정된 뷰 메타데이터 맵 */
  runtimeViews?: Record<string, RedDokiaViewMetadataPatch>;
  /** 스토리지 직렬화 포맷 및 사용자 정의 스키마 버전 */
  version?: string;
}

/**
 * `controller.exportLayoutJson()` 및 `importLayoutJson()`이 사용하는 전체 상태 무손실 직렬화 스냅샷 포맷 (`SPEC 15`)
 */
export interface RedDokiaSerializedSnapshot {
  /** RedDokia 전체 스냅샷 포맷 식별자 */
  __reddokiaSnapshot: true;
  /** 스토리지/스키마 버전 */
  version: string;
  /** 활성 테마 ID */
  themeId: string;
  /** 좌/우/하단 EdgeBar 표시 여부 */
  edgeBars: {
    left: boolean;
    right: boolean;
    bottom: boolean;
  };
  /** Slide-Over 오버레이 드로어 모드로 설정된 EdgeSlot 맵 (SPEC 34) */
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;
  /** 하단 상태바 표시 여부 */
  statusBarVisible: boolean;
  /** 마지막 포커스된 그룹 ID */
  activeGroupId: string;
  /** 루트 레이아웃 분할 트리 */
  rootGrid: SplitNode;
  /** 플로팅 윈도우 그룹 목록 */
  floatingGroups?: RedDokiaFloatingGroup[];
  /** 동적 뷰 및 런타임 탭 상태 패치 맵 */
  runtimeViews?: Record<string, RedDokiaViewMetadataPatch>;
}

/**
 * `scanEdgeGroups`가 반환하는 5개 Edge 슬롯 그룹 탐색 결과
 */
export interface EdgeGroupsScanResult {
  leftCol: SplitNode | null;
  leftTop: GroupNode | null;
  leftBottom: GroupNode | null;
  rightCol: SplitNode | null;
  rightTop: GroupNode | null;
  rightBottom: GroupNode | null;
  bottom: GroupNode | null;
  leftVisible: boolean;
  rightVisible: boolean;
}

/**
 * 커맨드 팔레트(`Ctrl+K`)에 등록할 명령어 아이템 인터페이스
 */
export interface RedDokiaCommandItem {
  /** 명령어 고유 ID */
  id: string;
  /** 검색 및 표시 라벨 */
  label: string;
  /** 카테고리 배지 (예: `'View'`, `'Layout'`, `'Theme'`) */
  category?: string;
  /** 단축키 안내 문자열 (예: `'Ctrl+B'`) */
  shortcut?: string;
  /** 아이콘 이름, 컴포넌트, 또는 커스텀 노드 */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  /** 명령어 실행 콜백 */
  action: () => void;
}

/**
 * 워크벤치 레이아웃 프리셋 정의 인터페이스
 */
export interface RedDokiaLayoutPreset {
  /** 프리셋 고유 ID */
  id: string;
  /** 프리셋 표시 이름 */
  label: string;
  /** 프리셋 설명 */
  description?: string;
  /** 선언형 레이아웃 스키마 객체 또는 팩토리 함수 */
  layout?: RedDokiaLayoutSchema;
  /** 새로운 레이아웃 트리를 생성하여 반환하는 팩토리 함수 */
  createLayout?: () => RedDokiaLayoutSchema;
}

export type RedDokiaLocale = 'ko' | 'en';

export interface RedDokiaLocaleStrings {
  // TopBar
  menuView: string;
  menuLayout: string;
  undoLayout: string;
  redoLayout: string;
  splitRight: string;
  splitDown: string;
  toggleZenMode: string;
  resetLayout: string;
  searchCommandPlaceholder: string;
  resetLayoutTooltip: string;
  undoTooltip: string;
  redoTooltip: string;

  // Group Header & Tab
  groupDragTooltip: string;
  tabDragTooltip: string;
  previewTabTooltip: string;
  pinnedTooltip: string;
  dirtyClosableTooltip: string;
  dirtyTooltip: string;
  closeTabTooltip: string;
  overflowTabsTooltip: string;
  splitRightHeaderTooltip: string;
  splitDownHeaderTooltip: string;
  floatViewHeaderTooltip: string;
  maximizeGroupTooltip: string;
  restoreGroupTooltip: string;
  collapsePanelTooltip: string;
  drawerActiveTooltip: string;
  drawerInactiveTooltip: string;
  lockedGroupTooltip?: string;
  emptyCenterMessage: string;
  emptyCenterSubMessage?: string;
  drawerResizeTooltip?: string;
  sashResizeTooltip?: string;
  cornerSashResizeTooltip?: string;

  // Tab Context Menu
  keepOpenPreview: string;
  renameTab: string;
  pinTab: string;
  unpinTab: string;
  closeTab: string;
  closeOtherTabs: string;
  closeTabsToRight: string;
  closeSavedTabs: string;
  closeAllTabs: string;
  splitRightMove: string;
  splitDownMove: string;
  redockToGrid: string;
  redockGroupToGrid?: string;
  floatWindow: string;
  floatGroupWindow?: string;
  popoutWindow: string;
  popoutGroupWindow?: string;
  maximizeRestoreGroup: string;
  lockGroup?: string;
  unlockGroup?: string;
  switchToDrawerMode?: string;
  switchToDockedMode?: string;

  // Command Palette
  palettePlaceholder: string;
  paletteEmpty: string;
  paletteClearTooltip?: string;
  paletteFooterHint?: string;
  cmdOpenViewPrefix?: string;
  cmdThemePrefix?: string;
  cmdPresetPrefix?: string;
  cmdFocusLeftGroup?: string;
  cmdFocusRightGroup?: string;
  cmdFocusUpGroup?: string;
  cmdFocusDownGroup?: string;
  cmdToggleLeftSidebar?: string;
  cmdToggleBottomPanel?: string;
  cmdToggleRightSidebar?: string;
  cmdToggleLeftDrawer?: string;
  cmdToggleRightDrawer?: string;
  cmdToggleBottomDrawer?: string;

  // Floating & Popout
  popoutButton: string;
  dockButton: string;
  dockBackToMainWindow: string;
  rollupFloatingTooltip: string;
  expandFloatingTooltip: string;
  maximizeFloatingTooltip: string;
  restoreFloatingTooltip: string;
  floatingResizeTooltip?: string;

  // StatusBar
  statusBarActive: string;
  statusBarPanels: string;
  statusBarBottom: string;

  // Drag HUD & Toast Messages
  hudSwapGroups?: string;
  hudHoldAltTearOff?: string;
  toastLayoutReset: string;
  toastNoSplitTab: string;
  toastGroupSwapped: string;
  toastDragCancelled: string;
  toastPresetApplied?: string;
  toastGroupMovedRootEdge?: string;
  toastGroupMovedSplit?: string;
  toastTabDockedEdge?: string;
  toastTabDockedRootEdge?: string;
  toastTabMergedFloating?: string;
  toastTabFloated?: string;
  toastGroupFloated?: string;
  toastTabPoppedOut?: string;
  toastGroupPoppedOut?: string;
}

/**
 * `<RedDokiaWorkbench ref={...} />` 또는 뷰 렌더러의 `controller` prop으로 전달되는
 * 프로그래매틱 워크벤치 제어 API
 */
export interface RedDokiaController {
  /**
   * 특정 뷰를 문서 그룹(또는 지정한 그룹)에 열고 활성화합니다.
   * 등록되지 않은 새로운 `viewId`와 `RedDokiaOpenViewOptions`(`templateId`, `params`, `title` 등)를 전달하면
   * 런타임에 새로운 동적 탭 인스턴스를 즉시 생성하여 마운트합니다.
   */
  openView: (
    viewId: string,
    targetGroupOrOptions?: string | RedDokiaOpenViewOptions
  ) => void;
  /**
   * 특정 뷰의 메타데이터(`title`, `dirty`, `pinned`, `badge`, `params` 등)를 런타임에 즉시 갱신합니다.
   */
  updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) => void;
  /** 런타임에 새로운 동적 뷰 스키마를 등록하고 선택적으로 즉시 오픈합니다. */
  registerView: <TParams = Record<string, any>>(
    spec: RedDokiaViewSpec<TParams>,
    options?: { open?: boolean; targetGroupId?: string }
  ) => void;
  /** 특정 뷰 탭의 고정(`pinned`) 상태를 토글하고 그룹 내 고정 영역(좌측)으로 정렬합니다. */
  togglePinView: (viewId: string) => void;
  /** 특정 뷰 탭의 미저장(`dirty` 도트 `●`) 표시 상태를 설정합니다. */
  setViewDirty: (viewId: string, dirty: boolean) => void;
  /** 특정 뷰 탭의 제목을 변경합니다 (SPEC 33). */
  renameView: (viewId: string, newTitle: string) => void;
  /** 임시 프리뷰(`preview: true`) 탭을 정규 영구 탭(`preview: false`)으로 승격합니다 (SPEC 33). */
  promotePreviewView: (viewId: string) => void;
  /** 특정 뷰 탭을 닫고 트리를 정규화합니다. */
  closeView: (viewId: string) => void;
  /** 그룹 내에서 지정한 탭(`keepViewId`)과 보호된(`pinned` / `closable === false`) 탭을 제외한 다른 모든 탭을 닫습니다 (SPEC 41). */
  closeOtherViews: (groupId: string, keepViewId: string) => void;
  /** 그룹 내에서 기준 탭(`pivotViewId`)의 오른쪽에 위치한 닫기 가능한 모든 탭을 일괄 닫습니다 (SPEC 41). */
  closeViewsToRight: (groupId: string, pivotViewId: string) => void;
  /** 그룹 내에서 미저장 변경(`dirty: true`) 상태가 아닌 저장 완료된 모든 탭을 일괄 닫습니다 (SPEC 41). */
  closeSavedViews: (groupId: string) => void;
  /** 그룹 내에서 보호된(`pinned` / `closable === false`) 탭을 제외한 모든 탭을 일괄 닫습니다 (SPEC 41). */
  closeAllViews: (groupId: string) => void;
  /** 특정 뷰 탭을 찾아 포커스를 이동합니다. */
  activateView: (viewId: string) => void;
  /** 지정한 그룹을 가로(`'horizontal'`) 또는 세로(`'vertical'`)로 분할합니다. */
  splitGroup: (groupId: string, direction: LayoutOrientation) => void;
  /** 뷰를 대상 그룹의 5-Zone(`'center'`, `'left'`, `'right'`, `'top'`, `'bottom'`)으로 도킹합니다. */
  dockViewToGroup: (viewId: string, targetGroupId: string, zone: DockZone) => void;
  /** 뷰를 워크벤치 최외곽 Root-Edge(`'left'`, `'right'`, `'top'`, `'bottom'`)로 분할 도킹합니다. */
  dockViewToRootEdge: (viewId: string, zone: Exclude<DockZone, 'center'>) => void;
  /** 뷰를 지정한 EdgeBar 슬롯(`'left-top'` 등)으로 도킹합니다. */
  dockViewToEdge: (viewId: string, slot: EdgeSlot) => void;
  /** 특정 뷰를 그리드에서 분리하여 Zero-Unmount 플로팅 창으로 띄웁니다. */
  floatView: (viewId: string, rect?: Partial<Rect>) => void;
  /** 특정 그리드 그룹의 모든 탭을 다중 탭 플로팅 창으로 한 번에 분리합니다 (SPEC 46). */
  floatGroup: (groupId: string, rect?: Partial<Rect>) => void;
  /** 다중 탭 플로팅 창의 모든 탭을 한 번에 문서 그리드 그룹으로 복귀시킵니다 (SPEC 52). */
  redockFloatingGroup: (floatingId: string, preferredGroupId?: string) => void;
  /** 플로팅 창의 헤더만 남기고 접기(Roll-up / Shade) 상태를 토글합니다 (SPEC 47). */
  toggleFloatingCollapse: (floatingId: string) => void;
  /** 플로팅 창의 전체 스테이지 최대화 상태를 토글합니다 (SPEC 47). */
  toggleFloatingMaximize: (floatingId: string) => void;
  /** 특정 뷰를 멀티 모니터용 별도 OS 브라우저 창(`window.open` Portal)으로 분리하여 띄웁니다 (SPEC 20). */
  popoutView: (viewId: string, rect?: Partial<Rect>) => void;
  /** 그리드 그룹 또는 다중 탭 플로팅 창 전체를 다중 탭 OS 브라우저 팝아웃 창(`window.open`)으로 한 번에 분리합니다 (SPEC 63). */
  popoutGroup: (groupId: string, rect?: Partial<Rect>) => void;
  /** 현재 별도 OS 브라우저 팝아웃 창으로 분리되어 열려 있는 뷰 ID 목록을 반환합니다 (SPEC 58). */
  getPopoutViewIds: () => string[];
  /** 팝아웃 창으로 분리된 특정 뷰(또는 다중 탭 팝아웃 그룹)를 메인 워크벤치 그리드로 즉시 복귀시킵니다 (`singleTabOnly: true` 지정 시 해당 탭 1개만 복귀, SPEC 58 & SPEC 65). */
  dockBackPopoutView: (
    viewId: string,
    preferredGroupId?: string,
    singleTabOnly?: boolean
  ) => void;
  /** 특정 그리드 그룹의 런타임 옵션(`showHeader`, `locked`)을 변경합니다 (SPEC 63). */
  setGroupOptions: (
    groupId: string,
    options: { showHeader?: boolean; locked?: boolean }
  ) => void;
  /** 현재 활성 그룹에서 지정한 방향(`'left' | 'right' | 'up' | 'down'`)에 인접한 그룹으로 포커스를 이동합니다 (SPEC 48). */
  focusAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') => boolean;
  /** 현재 활성 탭을 지정한 방향(`'left' | 'right' | 'up' | 'down'`)에 인접한 그룹으로 이동시킵니다 (SPEC 48). */
  moveActiveViewToAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') => boolean;
  /** 두 그룹의 탭 목록(`views`, `activeViewId`)을 1:1로 맞바꿉니다 (슬롯 정체성 보존). */
  swapGroups: (sourceGroupId: string, targetGroupId: string) => void;
  /** 특정 그룹의 접힘(Collapse) 상태를 토글합니다. */
  toggleGroupCollapse: (groupId: string) => void;
  /** 특정 EdgeBar 슬롯의 접힘 상태를 토글합니다. */
  toggleEdgeSlot: (slot: EdgeSlot) => void;
  /** 특정 EdgeBar 슬롯의 도킹(Grid Push) / 슬라이드 오버(Slide-Over Drawer) 모드를 전환합니다 (SPEC 34). */
  toggleEdgeSlotDrawer: (slot: EdgeSlot) => void;
  /** 특정 EdgeBar 슬롯이 현재 Slide-Over Drawer 모드인지 반환합니다 (SPEC 34). */
  isEdgeSlotDrawer: (slot: EdgeSlot) => boolean;
  /** 좌측 사이드바 컬럼 전체를 일괄 접거나 펼칩니다. */
  toggleLeftColumn: () => void;
  /** 우측 사이드바 컬럼 전체를 일괄 접거나 펼칩니다. */
  toggleRightColumn: () => void;
  /** 특정 그룹(생략 시 현재 활성 그룹)의 전체 화면 최대화(Zen Mode)를 토글합니다. */
  toggleMaximizeGroup: (groupId?: string) => void;
  /** 특정 분할 노드의 자식 크기를 균등하게 재분배합니다. */
  equalizeSplit: (splitId: string) => void;
  /** 레이아웃을 초기 `defaultLayout` 상태로 리셋합니다. */
  resetLayout: () => void;
  /** 워크벤치 테마를 변경합니다. */
  setTheme: (themeId: string) => void;
  /** 런타임 UI 언어(`'ko' | 'en'`)를 즉시 변경합니다 (SPEC 44). */
  setLocale: (locale: RedDokiaLocale) => void;
  /** 현재 활성화된 UI 언어(`'ko' | 'en'`)를 반환합니다 (SPEC 44). */
  getLocale: () => RedDokiaLocale;
  /** 커맨드 팔레트(`Ctrl+K`) 모달을 엽니다. */
  openCommandPalette: () => void;
  /** 현재 레이아웃 트리를 포맷팅된 JSON 문자열로 직렬화하여 반환합니다. */
  exportLayoutJson: () => string;
  /** JSON 문자열로부터 레이아웃 트리를 복원합니다. 성공 시 `true`를 반환합니다. */
  importLayoutJson: (json: string) => boolean;
  /** 현재 워크벤치의 전체 상태 스냅샷을 반환합니다. */
  getLayoutState: () => RedDokiaLayoutState;
  /** 직전 레이아웃 구조 변경을 실행 취소(Undo, `Alt+Z`)합니다. 복원 성공 시 `true`를 반환합니다. */
  undoLayout: () => boolean;
  /** 실행 취소한 레이아웃 구조 변경을 다시 실행(Redo, `Alt+Shift+Z`)합니다. 복원 성공 시 `true`를 반환합니다. */
  redoLayout: () => boolean;
  /** 현재 Undo 가능한 레이아웃 히스토리가 존재하는지 반환합니다. */
  canUndoLayout: () => boolean;
  /** 현재 Redo 가능한 레이아웃 히스토리가 존재하는지 반환합니다. */
  canRedoLayout: () => boolean;
}

/**
 * 뷰 컴포넌트(`RedDokiaViewSpec.component`) 또는 `renderView` 콜백에 전달되는 컨텍스트 파라미터
 */
export interface RedDokiaViewRenderProps<TParams = Record<string, any>> {
  /** 렌더링할 뷰 ID */
  viewId: string;
  /** 뷰 메타데이터 명세 */
  viewSpec?: RedDokiaViewSpec<TParams>;
  /** `viewSpec?.params`에 대한 단축 접근자 */
  params?: TParams;
  /** 현재 뷰가 속한 그룹 ID */
  groupId: string | null;
  /** 현재 뷰가 소속 그룹의 활성 탭으로서 화면에 표시 중인지 여부 */
  isActive: boolean;
  /** 기하학 솔버가 계산한 현재 뷰 컨텐츠 영역의 픽셀 너비 (px) */
  width: number;
  /** 기하학 솔버가 계산한 현재 뷰 컨텐츠 영역의 픽셀 높이 (px) */
  height: number;
  /** 현재 워크벤치 상태 */
  layoutState: RedDokiaLayoutState;
  /** 현재 계산된 기하학 좌표 결과 */
  geometry: SolvedGeometry;
  /** 명령형 워크벤치 컨트롤러 인스턴스 */
  controller: RedDokiaController;
}

/**
 * `renderEmptyCenter` 콜백에 전달되는 컨텍스트 파라미터
 */
export interface RedDokiaEmptyCenterRenderProps {
  /** 명령형 워크벤치 컨트롤러 인스턴스 */
  controller: RedDokiaController;
}

/**
 * 탭 우클릭 컨텍스트 메뉴에 추가할 사용자 정의 메뉴 항목 인터페이스
 */
export interface RedDokiaTabContextMenuItem {
  /** 메뉴 항목 고유 ID */
  id: string;
  /** 메뉴에 표시할 텍스트 라벨 */
  label: string;
  /** 내장 아이콘 이름 문자열, 컴포넌트, 또는 커스텀 React 아이콘 노드 */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;
  /** 강조/경고(붉은색) 스타일 적용 여부 */
  danger?: boolean;
  /** 이 항목 위에 구분선(Divider)을 표시할지 여부 */
  dividerBefore?: boolean;
  /** 클릭 시 실행할 액션 콜백 */
  action: () => void;
}

/**
 * `getTabContextMenuItems` 콜백에 전달되는 탭 우클릭 컨텍스트 파라미터
 */
export interface RedDokiaTabContextMenuProps {
  /** 우클릭된 탭의 뷰 ID */
  viewId: string;
  /** 우클릭된 뷰의 메타데이터 명세 */
  viewSpec?: RedDokiaViewSpec;
  /** 우클릭된 탭이 속한 그룹 ID */
  groupId: string;
  /** 명령형 워크벤치 컨트롤러 인스턴스 */
  controller: RedDokiaController;
}

/**
 * `renderGroupHeaderActions` 콜백에 전달되는 그룹 헤더 컨텍스트 파라미터
 */
export interface RedDokiaGroupHeaderRenderProps {
  /** 대상 그룹 노드 */
  group: GroupNode;
  /** 현재 그룹에서 활성화된 뷰 ID */
  activeViewId: string | null;
  /** 현재 활성 뷰의 메타데이터 명세 */
  activeViewSpec?: RedDokiaViewSpec;
  /** 명령형 워크벤치 컨트롤러 인스턴스 */
  controller: RedDokiaController;
}

/**
 * `renderTab` 콜백에 전달되는 개별 탭 렌더 컨텍스트 파라미터 (SPEC 33)
 */
export interface RedDokiaTabRenderProps {
  /** 탭의 뷰 ID */
  viewId: string;
  /** 탭의 뷰 메타데이터 명세 */
  viewSpec?: RedDokiaViewSpec;
  /** 소속된 그리드 그룹 노드 (플로팅 창 내부일 경우 `undefined`) */
  group?: GroupNode;
  /** 소속된 그룹 ID (또는 플로팅 그룹 ID) */
  groupId: string;
  /** 현재 소속 그룹에서 활성화된 탭인지 여부 */
  isActive: boolean;
  /** 임시 프리뷰 탭(`preview: true`)인지 여부 */
  isPreview: boolean;
  /** 현재 인라인 이름 변경 편집 중인지 여부 */
  isRenaming: boolean;
  /** 기본 탭 내부 콘텐츠 노드 (래핑 확장에 활용 가능) */
  defaultTab: React.ReactNode;
  /** 인라인 이름 변경 모드로 진입하는 트리거 함수 */
  startRename: () => void;
  /** 탭 닫기 실행 함수 */
  close: () => void;
  /** 탭 고정 토글 함수 */
  togglePin: () => void;
  /** 명령형 워크벤치 컨트롤러 인스턴스 */
  controller: RedDokiaController;
}

/**
 * 반응형 자동 접힘(Responsive Auto-Collapse) 및 CenterStage 보호 정책 (SPEC 28)
 */
export interface ResponsiveCollapsePolicy {
  /** 반응형 자동 접힘 활성화 여부 (기본값: `false`) */
  enabled?: boolean;
  /** 우측 사이드바 자동 접힘 임계 너비 (기본값: `920` px) */
  rightCollapseWidth?: number;
  /** 좌측 사이드바 자동 접힘 임계 너비 (기본값: `680` px) */
  leftCollapseWidth?: number;
  /** 하단 패널 자동 접힘 임계 높이 (기본값: `480` px) */
  bottomCollapseHeight?: number;
  /** 화면 재확장 시 진동(Flicker) 방지를 위한 히스테리시스 여유 폭 (기본값: `32` px) */
  hysteresisPx?: number;
}

/**
 * `<RedDokiaWorkbench />` 메인 컴포넌트 Props 인터페이스
 */
export interface RedDokiaWorkbenchProps {
  /** 등록할 전체 뷰 메타데이터 목록 (`RedDokiaViewSpec[]` 권장, 각 항목에 `component` 포함 가능) */
  views: RedDokiaViewSpec[] | Record<string, RedDokiaViewSpec>;
  /** 초기 레이아웃 스키마 (`type: 'row' | 'col'` 및 `views`로 구성된 선언형 트리 데이터) */
  defaultLayout: RedDokiaLayoutSchema;
  /** 컨트롤러 준비 완료 시 호출되는 콜백 */
  onReady?: (controller: RedDokiaController) => void;
  /** 개별 뷰에 `component`가 지정되지 않았을 때 사용할 기본 뷰 렌더러 (선택 사항) */
  renderView?: (props: RedDokiaViewRenderProps) => React.ReactNode;
  /** 개별 탭 내부 콘텐츠를 커스텀 렌더링할 때 사용하는 렌더 프롭 (SPEC 33) */
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;
  /** 사용자가 탭 이름을 인라인 변경했을 때 호출되는 콜백 (SPEC 33) */
  onRenameView?: (viewId: string, newTitle: string) => void;
  /** 중앙 편집기 그룹의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 렌더러 */
  renderEmptyCenter?: (props: RedDokiaEmptyCenterRenderProps) => React.ReactNode;
  /** 각 탭 그룹 헤더의 우측 액션 영역(최소화 버튼 좌측)에 렌더링할 커스텀 UI 슬롯 */
  renderGroupHeaderActions?: (props: RedDokiaGroupHeaderRenderProps) => React.ReactNode;
  /** 상단 헤더 바 우측 영역(테마 스위처 좌측)에 추가로 렌더링할 커스텀 UI 슬롯 */
  renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
  /** 하단 상태바 우측 영역(해상도 표시 좌측)에 추가로 렌더링할 커스텀 UI 슬롯 */
  renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
  /** 탭을 우클릭했을 때 기본 컨텍스트 메뉴 하단에 추가할 커스텀 메뉴 항목 생성 콜백 */
  getTabContextMenuItems?: (
    props: RedDokiaTabContextMenuProps
  ) => RedDokiaTabContextMenuItem[];
  /**
   * 사용자가 탭 닫기(X 버튼, 휠 클릭, 컨텍스트 메뉴, `controller.closeView`)를 시도할 때 호출되는 가드 콜백.
   * `false` 또는 `Promise<false>`를 반환하면 탭 닫기가 취소됩니다.
   */
  onBeforeCloseView?: (
    viewId: string,
    viewSpec?: RedDokiaViewSpec
  ) => boolean | void | Promise<boolean>;
  /** 사용할 테마 맵 (기본값: `REDDOKIA_THEMES`) */
  themes?: Record<string, RedDokiaTheme>;
  /** 런타임 커스텀 테마 토큰 오버라이드 */
  customTheme?: Partial<RedDokiaTheme>;
  /** 초기 테마 ID (기본값: `'dark'`) */
  defaultThemeId?: string;
  /** 초기 활성 그룹 ID (생략 시 `defaultLayout`의 `centerStage` 그룹 또는 첫 번째 그룹 ID 자동 선택) */
  defaultActiveGroupId?: string;
  /** 상단 헤더에 표시할 워크벤치 타이틀 */
  title?: string;
  /** 상단 좌측 로고 배지 텍스트 (기본값: `'RD'`) */
  logoText?: string;
  /** 상단 메뉴/툴바 표시 여부 (기본값: `true`, `false` 시 순수 그리드 상단 확장) */
  showTopBar?: boolean;
  /** 좌/우 외곽 EdgeBar 레일 표시 여부 (기본값: `true`) */
  showEdgeBars?: boolean;
  /** 좌측 EdgeBar 레일 표시 여부 */
  showLeftEdgeBar?: boolean;
  /** 우측 EdgeBar 레일 표시 여부 */
  showRightEdgeBar?: boolean;
  /** 하단 상태바 표시 여부 (기본값: `true`) */
  showStatusBar?: boolean;
  /** 전역 키보드 단축키(Ctrl+K, Ctrl+B, Ctrl+J, Shift+Esc) 활성화 여부 (기본값: `true`) */
  enableShortcuts?: boolean;
  /** 지정 시 해당 키로 `localStorage`에 레이아웃 상태를 자동 저장 및 복원 */
  storageKey?: string;
  /**
   * 스토리지 스키마 버전 (기본값: `'1'`).
   * 레이아웃 구조를 변경했을 때 이 값을 올리면 기존 사용자의 구버전 캐시를 안전하게 폐기하고 최신 `defaultLayout`으로 초기화합니다.
   */
  storageVersion?: string | number;
  /** 커맨드 팔레트(`Ctrl+K`)에 추가할 커스텀 명령어 목록 */
  commands?: RedDokiaCommandItem[];
  /** 커맨드 팔레트에서 선택 가능한 레이아웃 프리셋 목록 */
  presets?: RedDokiaLayoutPreset[];
  /** 레이아웃 상태가 변경될 때마다 호출되는 이벤트 콜백 */
  onLayoutChange?: (state: RedDokiaLayoutState) => void;
  /** Sash 드래그(120fps Direct-DOM) 또는 리사이즈로 인해 활성 뷰의 픽셀 크기가 바뀔 때 호출되는 Zero-Allocation 콜백 */
  onViewResize?: (event: RedDokiaResizeEvent) => void;
  /** 뷰포트 축소 시 우선순위에 따라 외곽 사이드바를 자동 접고 확장 시 복원하는 반응형 정책 (SPEC 28) */
  responsiveCollapse?: boolean | ResponsiveCollapsePolicy;
  /** 초기에 Slide-Over 오버레이 드로어(Drawer) 모드로 동작할 EdgeSlot 목록 또는 맵 (SPEC 34) */
  edgeDrawerSlots?: EdgeSlot[] | Partial<Record<EdgeSlot, boolean>>;
  /** 그룹 헤더 우측에 기본 인라인 액션 버튼(우측/하단 분할, 플로팅 분리, 최대화)을 표시할지 여부 (기본값: `false` — 탭 드래그 및 탭 우클릭 컨텍스트 메뉴로 기본 제공, SPEC 41) */
  showGroupHeaderActions?: boolean;
  /** 내장 크롬 UI 언어 설정 (`'ko'` 기본값 | `'en'`, SPEC 44) */
  locale?: RedDokiaLocale;
  /** 내장 UI 문자열 중 일부 또는 전체를 사용자 정의 텍스트로 오버라이드 (SPEC 44) */
  localeStrings?: Partial<RedDokiaLocaleStrings>;
  /**
   * 탭이 1개뿐인 그룹에서 분할(`Split Right` / `Split Down`)을 실행했을 때
   * 새 분할 그룹에 배치할 복제 뷰 스펙 또는 뷰 ID를 생성하는 선택적 팩토리 콜백 (SPEC 52).
   * 생략 시 원본 뷰와 동일한 컴포넌트/템플릿을 공유하는 동적 복제 탭을 자동 생성합니다.
   */
  onDuplicateView?: (
    sourceViewId: string,
    groupId: string,
    direction: LayoutOrientation
  ) => string | RedDokiaViewSpec | null | undefined;
}

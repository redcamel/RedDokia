/**
 * Core TypeScript definitions, declarative layout/view schemas, geometry contracts, theme tokens, locale dictionaries, and controller interfaces for RedDokia.
 * @ko RedDokia의 핵심 TypeScript 타입 정의, 선언형 레이아웃·뷰 스키마, 지오메트리 계약, 테마 토큰, 다국어 사전 및 컨트롤러 인터페이스 모음입니다.
 *
 * @packageDocumentation
 */

import type { RedDokiaIconName } from '../icons/svgRegistry';

/**
 * Framework-neutral inline CSS style object applied to the root `.reddokia-root` container.
 * Compatible with standard CSS properties, numeric pixel values, CSS custom properties (`--*`), and `React.CSSProperties`.
 * @ko 루트 `.reddokia-root` 컨테이너에 적용하는 프레임워크 중립 인라인 CSS 스타일 객체 타입입니다. 표준 CSS 속성, 숫자 값, CSS 변수(`--*`), `React.CSSProperties`와 호환됩니다.
 */
export type RedDokiaStyle = Partial<
  Record<
    Exclude<
      keyof CSSStyleDeclaration,
      'length' | 'parentRule' | 'getPropertyValue' | 'item' | 'removeProperty' | 'setProperty'
    >,
    string | number
  >
> &
  Record<`--${string}`, string | number | undefined>;

/**
 * Framework-neutral view component or DOM mount handler accepted by `views[].component` and `openView(..., { component })`.
 * Supports React function/class/exotic components, Vue 3 components, Svelte 5 components, and Vanilla DOM mount handlers.
 * @ko `views[].component` 및 `openView(..., { component })`에 전달하는 프레임워크 중립 뷰 컴포넌트 또는 DOM 마운트 핸들러 타입입니다.
 */
export type RedDokiaViewComponent<TParams = Record<string, any>> =
  | ((props: RedDokiaViewRenderProps<TParams>) => unknown)
  | (new (props: RedDokiaViewRenderProps<TParams>, context?: any) => unknown)
  | RedDokiaViewMountHandler<TParams>
  | Record<string, any>;

/**
 * Axis direction along which a split container arranges its children.
 * @ko 분할 컨테이너가 자식 노드를 배치하는 축 방향입니다 (`'horizontal'`: 좌우 배치, `'vertical'`: 상하 배치).
 */
export type RedDokiaLayoutOrientation = 'horizontal' | 'vertical';

/**
 * Named peripheral tool-window slot anchored to an outer workbench edge.
 * @ko 워크벤치 외곽 사이드바 및 하단 바에 연결되는 주변부 도구 패널 슬롯 위치입니다.
 */
export type RedDokiaEdgeSlot =
  | 'left-top'
  | 'left-bottom'
  | 'right-top'
  | 'right-bottom'
  | 'bottom-left'
  | 'bottom-right';

/**
 * Policy determining whether a group remains in the tree or is pruned once its last view closes.
 * @ko 그룹 내 모든 탭이 닫혔을 때 빈 영역을 유지할지(`'keep'`) 트리에서 제거할지(`'prune'`) 결정하는 정책입니다.
 */
export type RedDokiaEmptyBehavior = 'keep' | 'prune';

/**
 * Directional drop zone within a target group or root container during drag-and-dock gestures.
 * @ko 드래그 앤 도킹 시 대상 그룹 또는 루트 컨테이너 내부의 드롭 분할 방향 영역입니다.
 */
export type RedDokiaDockZone = 'center' | 'left' | 'right' | 'top' | 'bottom';

/**
 * Pixel-aligned bounding rectangle relative to the layout container origin.
 * @ko 레이아웃 컨테이너 원점 기준의 픽셀 단위 사각형 영역 좌표 및 크기입니다.
 */
export interface RedDokiaRect {
  /**
   * Top offset in pixels.
   * @ko 상단 오프셋 좌표 (px).
   */
  top: number;

  /**
   * Left offset in pixels.
   * @ko 좌측 오프셋 좌표 (px).
   */
  left: number;

  /**
   * Width in pixels.
   * @ko 가로 너비 (px).
   */
  width: number;

  /**
   * Height in pixels.
   * @ko 세로 높이 (px).
   */
  height: number;
}

/**
 * Size bounds and resize behavior constraints attached to a layout tree node.
 * @ko 레이아웃 트리 노드에 부여되는 크기 제한 및 리사이즈 동작 제약 조건입니다.
 */
export interface RedDokiaNodeConstraints {
  /**
   * Minimum guaranteed size in pixels along the parent split axis.
   * @ko 부모 분할 축 방향의 최소 보장 크기 (px).
   */
  minSize?: number;

  /**
   * Maximum allowed size in pixels along the parent split axis.
   * @ko 부모 분할 축 방향의 최대 허용 크기 (px).
   */
  maxSize?: number;

  /**
   * Minimum allowed width in pixels regardless of split orientation.
   * @ko 분할 방향과 무관하게 적용되는 최소 가로 너비 (px).
   */
  minWidth?: number;

  /**
   * Maximum allowed width in pixels regardless of split orientation.
   * @ko 분할 방향과 무관하게 적용되는 최대 가로 너비 (px).
   */
  maxWidth?: number;

  /**
   * Minimum allowed height in pixels regardless of split orientation.
   * @ko 분할 방향과 무관하게 적용되는 최소 세로 높이 (px).
   */
  minHeight?: number;

  /**
   * Maximum allowed height in pixels regardless of split orientation.
   * @ko 분할 방향과 무관하게 적용되는 최대 세로 높이 (px).
   */
  maxHeight?: number;

  /**
   * Whether dragging past the minimum size threshold snaps the node into a collapsed state (`false` by default).
   * @ko 최소 크기 임계값 이하로 드래그했을 때 자동으로 접힘(collapse) 상태로 스냅할지 여부 (기본값 `false`).
   */
  snap?: boolean;

  /**
   * Locks the node at a fixed pixel size and prevents interactive sash resizing.
   * @ko 노드를 고정 픽셀 크기로 잠그고 새시 드래그 리사이즈를 비활성화할지 여부.
   */
  fixed?: boolean;
}

/**
 * Leaf node in the normalized layout tree representing a tabbed panel group.
 * @ko 정규화된 레이아웃 트리에서 탭 패널 그룹을 나타내는 리프(leaf) 노드입니다.
 */
export interface RedDokiaGroupNode {
  /**
   * Unique identifier of the group node.
   * @ko 그룹 노드의 고유 식별자.
   */
  id: string;

  /**
   * Discriminant node type tag (`'group'`).
   * @ko 노드 종류 판별 태그 (`'group'`).
   */
  type: 'group';

  /**
   * Proportional weight or pixel size share within the parent split container.
   * @ko 부모 분할 컨테이너 내에서 차지하는 비율 가중치 또는 크기 값.
   */
  size: number;

  /**
   * Previously allocated pixel size preserved across collapse/expand cycles.
   * @ko 접힘/펼침 전환 시 이전 크기를 복원하기 위해 캐싱된 크기 값.
   */
  cachedSize?: number;

  /**
   * Whether the group is currently collapsed to zero visible space in the grid.
   * @ko 그룹이 현재 그리드 내에서 접혀 숨겨진 상태인지 여부.
   */
  collapsed?: boolean;

  /**
   * Marks the primary contents document root group that persists even when all tabs are closed.
   * @ko 모든 탭이 닫혀도 사라지지 않고 보존되는 본문(contents) 기본 문서 그룹인지 여부.
   */
  isContentsRootGroup?: boolean;

  /**
   * Explicit empty-group retention policy when the last tab in this group closes.
   * @ko 마지막 탭이 닫혔을 때 빈 그룹을 유지할지 제거할지 결정하는 정책.
   */
  emptyBehavior?: RedDokiaEmptyBehavior;

  /**
   * Associated peripheral edge-bar slot if this group acts as a docked tool sidebar/panel.
   * @ko 이 그룹이 외곽 사이드바/하단 슬롯에 연결된 경우 해당 슬롯 식별자.
   */
  edgeSlot?: RedDokiaEdgeSlot;

  /**
   * Enables the peripheral tool window icon rail (`EdgeBar`) for this group's side (`left` or `right`).
   * @ko 이 그룹이 속한 방향(`left` 또는 `right`)의 외곽 툴 윈도우 아이콘 레일(`EdgeBar`)을 활성화할지 여부.
   */
  edgeBar?: boolean;

  /**
   * Min/max dimension bounds and snap/fixed constraints for this group.
   * @ko 이 그룹에 적용되는 최소/최대 크기 및 스냅·고정 제약 조건.
   */
  constraints?: RedDokiaNodeConstraints;

  /**
   * Ordered list of view IDs currently hosted as tabs in this group.
   * @ko 현재 이 그룹에 탭 순서대로 열려 있는 뷰 ID 배열.
   */
  views: string[];

  /**
   * Currently active (foreground) view ID in this group, or `null` when empty.
   * @ko 이 그룹에서 현재 활성화된 탭의 뷰 ID (비어 있으면 `null`).
   */
  activeViewId: string | null;

  /**
   * Controls whether the group's tab header bar is rendered (`true` by default).
   * @ko 그룹 상단 탭 헤더 바 표시 여부 (기본값 `true`, `false` 시 크롬리스 패널로 렌더링).
   */
  showHeader?: boolean;

  /**
   * Prevents external tabs from being dropped into this group and blocks tab close/undock actions when locked.
   * @ko 외부 탭 드롭 유입 및 탭 닫기/분리를 차단하는 그룹 잠금 여부.
   */
  locked?: boolean;
}

/**
 * Branch node in the normalized layout tree that divides space among child nodes along an axis.
 * @ko 자식 노드들을 가로 또는 세로 축으로 분할 배치하는 레이아웃 트리의 분기(branch) 노드입니다.
 */
export interface RedDokiaSplitNode {
  /**
   * Unique identifier of the split container node.
   * @ko 분할 컨테이너 노드의 고유 식별자.
   */
  id: string;

  /**
   * Discriminant node type tag (`'split'`).
   * @ko 노드 종류 판별 태그 (`'split'`).
   */
  type: 'split';

  /**
   * Axis along which child nodes are laid out (`'horizontal'` or `'vertical'`).
   * @ko 자식 노드들이 배치되는 분할 축 방향 (`'horizontal'` 또는 `'vertical'`).
   */
  orientation: RedDokiaLayoutOrientation;

  /**
   * Proportional weight or size share within the parent split container.
   * @ko 부모 분할 컨테이너 내에서 차지하는 비율 가중치 또는 크기 값.
   */
  size: number;

  /**
   * Cached pixel size preserved prior to collapsing this split branch.
   * @ko 분할 브랜치가 접히기 직전의 복원용 캐시 크기 값.
   */
  cachedSize?: number;

  /**
   * Whether the entire split branch is currently collapsed.
   * @ko 이 분할 브랜치 전체가 현재 접혀 있는지 여부.
   */
  collapsed?: boolean;

  /**
   * Marks the primary contents workspace stage container protected from automatic pruning.
   * @ko 자동 가지치기(prune)로부터 보호되는 본문(contents) 메인 작업 스테이지 컨테이너 여부.
   */
  isContentsStage?: boolean;

  /**
   * Size bounds and resize priority constraints applied to this split branch.
   * @ko 이 분할 컨테이너에 적용되는 크기 제한 및 리사이즈 제약 조건.
   */
  constraints?: RedDokiaNodeConstraints;

  /**
   * Ordered child layout nodes (`RedDokiaGroupNode` or nested `RedDokiaSplitNode`).
   * @ko 분할 축 순서대로 배치된 자식 레이아웃 노드 목록.
   */
  children: RedDokiaLayoutNode[];
}

/**
 * Discriminated union of any node (`RedDokiaGroupNode` or `RedDokiaSplitNode`) in the normalized layout tree.
 * @ko 정규화된 레이아웃 트리를 구성하는 모든 노드(`RedDokiaGroupNode` 또는 `RedDokiaSplitNode`) 유니온 타입입니다.
 */
export type RedDokiaLayoutNode = RedDokiaGroupNode | RedDokiaSplitNode;

/**
 * Declarative authoring schema for defining a tabbed group in `layout`.
 * @ko 초기 레이아웃(`layout`) 정의 시 탭 그룹을 선언적으로 작성하기 위한 스키마입니다.
 */
export interface RedDokiaGroupSchema {
  /**
   * Optional stable group ID (auto-generated if omitted).
   * @ko 선택적 고유 그룹 ID (생략 시 자동 생성).
   */
  id?: string;

  /**
   * Groups do not specify a split `type` (`'row' | 'col'` is reserved for {@link RedDokiaSplitSchema}).
   * @ko 단일 탭 그룹은 `type`을 지정하지 않습니다 (`'row' | 'col'`은 분할 컨테이너 전용).
   */
  type?: never;

  /**
   * Initial ordered array of view IDs to open as tabs in this group.
   * @ko 초기 렌더링 시 이 그룹에 탭 순서대로 열릴 뷰 ID 배열.
   */
  children: string[];

  /**
   * View ID of the initially active tab (defaults to the first entry in `children`).
   * @ko 초기 활성화할 탭의 뷰 ID (생략 시 `children`의 첫 번째 뷰 선택).
   */
  activeViewId?: string | null;

  /**
   * Relative flex weight or initial size share among siblings.
   * @ko 형제 노드 간 상대적 크기 비율 가중치.
   */
  size?: number;

  /**
   * Minimum size in pixels along the parent split orientation.
   * @ko 부모 분할 축 기준 최소 크기 (px).
   */
  minSize?: number;

  /**
   * Maximum size in pixels along the parent split orientation.
   * @ko 부모 분할 축 기준 최대 크기 (px).
   */
  maxSize?: number;

  /**
   * Minimum width in pixels.
   * @ko 최소 가로 너비 (px).
   */
  minWidth?: number;

  /**
   * Maximum width in pixels.
   * @ko 최대 가로 너비 (px).
   */
  maxWidth?: number;

  /**
   * Minimum height in pixels.
   * @ko 최소 세로 높이 (px).
   */
  minHeight?: number;

  /**
   * Maximum height in pixels.
   * @ko 최대 세로 높이 (px).
   */
  maxHeight?: number;

  /**
   * Enables drag-to-collapse snapping when resized below `minSize` (`false` by default).
   * @ko 최소 크기 이하로 리사이즈할 때 자동 접힘 스냅을 활성화할지 여부 (기본값 `false`).
   */
  snap?: boolean;

  /**
   * Locks the group at a fixed pixel size and disables sash dragging.
   * @ko 그룹 크기를 고정하고 새시 드래그 리사이즈를 비활성화할지 여부.
   */
  fixed?: boolean;

  /**
   * Whether to display the group tab header bar (`true` by default).
   * @ko 그룹 상단 탭 헤더 바 표시 여부 (기본값 `true`).
   */
  showHeader?: boolean;

  /**
   * Whether the group starts locked against external tab drops and tab removal.
   * @ko 외부 탭 드롭 및 탭 닫기/이동을 제한하는 잠금 상태로 시작할지 여부.
   */
  locked?: boolean;

  /**
   * Custom empty-state component or DOM mount handler displayed when all tabs in the `contents` root group are closed.
   * @ko 본문(`contents`) 루트 그룹의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 컴포넌트 또는 DOM 마운트 핸들러.
   */
  emptyContents?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaEmptyContentsRenderProps) => any)
    | unknown;
}

/**
 * Declarative authoring schema for a peripheral EdgeBar slot group (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `rightBottomEdgeBar`, `bottomLeftEdgeBar`, `bottomRightEdgeBar`).
 * @ko 외곽 에지바 슬롯(`*EdgeBar`)에 지정하는 단일 툴 그룹 옵션 스키마입니다.
 */
export interface RedDokiaEdgeBarSchema {
  /**
   * Optional stable group ID (auto-generated from the edge slot if omitted).
   * @ko 선택적 고유 그룹 ID (생략 시 에지 슬롯 기준 자동 생성).
   */
  id?: string;

  /**
   * EdgeBar slots cannot be split containers (`type` is disallowed).
   * @ko 에지바 슬롯은 단일 툴 그룹이므로 분할 `type`을 지정할 수 없습니다.
   */
  type?: never;

  /**
   * Ordered array of view IDs registered in this EdgeBar slot.
   * @ko 이 에지바 슬롯에 등록될 뷰 ID 배열.
   */
  children: string[];

  /**
   * View ID of the initially active tab (defaults to the first entry in `children`).
   * @ko 초기 활성화할 뷰 ID (생략 시 `children`의 첫 번째 뷰 선택).
   */
  activeViewId?: string | null;

  /**
   * Initial width (for left/right slots) or height (for bottom slots).
   * @ko 초기 가로 폭(좌·우 슬롯) 또는 세로 높이(하단 슬롯).
   */
  size?: number;

  /**
   * Minimum size in pixels along the panel's resize axis.
   * @ko 리사이즈 축 기준 최소 크기 (px).
   */
  minSize?: number;

  /**
   * Maximum size in pixels along the panel's resize axis.
   * @ko 리사이즈 축 기준 최대 크기 (px).
   */
  maxSize?: number;

  /**
   * Minimum width in pixels.
   * @ko 최소 가로 너비 (px).
   */
  minWidth?: number;

  /**
   * Maximum width in pixels.
   * @ko 최대 가로 너비 (px).
   */
  maxWidth?: number;

  /**
   * Minimum height in pixels.
   * @ko 최소 세로 높이 (px).
   */
  minHeight?: number;

  /**
   * Maximum height in pixels.
   * @ko 최대 세로 높이 (px).
   */
  maxHeight?: number;

  /**
   * Enables drag-to-collapse snapping when resized below `minSize` (`false` by default).
   * @ko 최소 크기 이하로 리사이즈할 때 자동 접힘 스냅을 활성화할지 여부 (기본값 `false`).
   */
  snap?: boolean;

  /**
   * Locks the panel at a fixed pixel size and disables sash dragging.
   * @ko 패널 크기를 고정하고 새시 드래그 리사이즈를 비활성화할지 여부.
   */
  fixed?: boolean;

  /**
   * Whether the EdgeBar panel starts collapsed into the rail.
   * @ko 초기 렌더링 시 에지바 레일로 접힌 상태로 시작할지 여부.
   */
  collapsed?: boolean;

  /**
   * Whether to display the group header bar (`true` by default).
   * @ko 상단 헤더 바 표시 여부 (기본값 `true`).
   */
  showHeader?: boolean;

  /**
   * Whether the group starts locked.
   * @ko 잠금 상태로 시작할지 여부.
   */
  locked?: boolean;
}

/**
 * Declarative authoring schema for defining a row/column split container in `layout`.
 * @ko 초기 레이아웃(`layout`)에서 가로(`'row'`) 또는 세로(`'col'`) 분할 컨테이너를 선언적으로 정의하는 스키마입니다.
 */
export interface RedDokiaSplitSchema {
  /**
   * Optional stable split container ID (auto-generated if omitted).
   * @ko 선택적 분할 컨테이너 고유 ID (생략 시 자동 생성).
   */
  id?: string;

  /**
   * Split axis direction (`'row'` for horizontal left-to-right, `'col'` for vertical top-to-bottom).
   * Defaults to `'row'` when omitted.
   * @ko 분할 축 방향 (`'row'`: 좌우 배치, `'col'`: 상하 배치, 생략 시 기본값 `'row'`).
   * @defaultValue `'row'`
   */
  type?: 'row' | 'col';

  /**
   * Relative flex weight or size share within the parent split.
   * @ko 부모 분할 컨테이너 내에서의 상대적 크기 비율 가중치.
   */
  size?: number;

  /**
   * Minimum size in pixels along the parent split axis.
   * @ko 부모 분할 축 기준 최소 크기 (px).
   */
  minSize?: number;

  /**
   * Maximum size in pixels along the parent split axis.
   * @ko 부모 분할 축 기준 최대 크기 (px).
   */
  maxSize?: number;

  /**
   * Minimum width in pixels.
   * @ko 최소 가로 너비 (px).
   */
  minWidth?: number;

  /**
   * Maximum width in pixels.
   * @ko 최대 가로 너비 (px).
   */
  maxWidth?: number;

  /**
   * Minimum height in pixels.
   * @ko 최소 세로 높이 (px).
   */
  minHeight?: number;

  /**
   * Maximum height in pixels.
   * @ko 최대 세로 높이 (px).
   */
  maxHeight?: number;

  /**
   * Enables drag-to-collapse snapping below minimum size (`false` by default).
   * @ko 최소 크기 미만 드래그 시 자동 접힘 스냅 활성화 여부 (기본값 `false`).
   */
  snap?: boolean;

  /**
   * Locks this split branch at a fixed pixel size.
   * @ko 이 분할 컨테이너의 크기를 고정할지 여부.
   */
  fixed?: boolean;

  /**
   * Child split or group schemas arranged along this container's axis.
   * @ko 분할 축을 따라 배치될 자식 스키마 노드 배열.
   */
  children: RedDokiaLayoutNodeSchema[];

  /**
   * Custom empty-state component or DOM mount handler displayed when all closable tabs in the `contents` stage are closed.
   * @ko 본문(`contents`) 영역의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 컴포넌트 또는 DOM 마운트 핸들러.
   */
  emptyContents?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaEmptyContentsRenderProps) => any)
    | unknown;
}

/**
 * Union of declarative schema nodes or view-ID array shorthand (`string[]`) accepted inside a `RedDokiaSplitSchema.children` array.
 * @ko 분할 컨테이너의 `children` 배열 내부에 허용되는 선언형 스키마 노드(`RedDokiaSplitSchema`, `RedDokiaGroupSchema`) 또는 뷰 ID 배열 단축 표기(`string[]`)의 유니온 타입입니다.
 */
export type RedDokiaLayoutNodeSchema =
  | RedDokiaSplitSchema
  | RedDokiaGroupSchema
  | string[];

/**
 * Value accepted for any peripheral `*EdgeBar` zone (`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `rightBottomEdgeBar`, `bottomLeftEdgeBar`, `bottomRightEdgeBar`) in {@link RedDokiaZoneLayoutSchema}.
 * @ko {@link RedDokiaZoneLayoutSchema}의 6개 외곽 에지바 슬롯(`*EdgeBar`)에 지정할 수 있는 값 타입입니다 (뷰 ID 배열 또는 단일 에지바 그룹 옵션 객체).
 */
export type RedDokiaEdgeBarZoneValue = string[] | RedDokiaEdgeBarSchema;

/**
 * Value accepted for the central `contents` workspace zone in {@link RedDokiaZoneLayoutSchema}.
 * @ko {@link RedDokiaZoneLayoutSchema}의 본문 `contents` 영역에 지정할 수 있는 값 타입입니다 (뷰 ID 배열, 단일 그룹 옵션 객체, 또는 `'row' | 'col'` 중첩 분할 트리).
 */
export type RedDokiaContentsZoneValue =
  | string[]
  | RedDokiaGroupSchema
  | RedDokiaSplitSchema;

/**
 * Props passed to custom shell bar components (`topBar.left`, `topBar.right`, `statusBar.left`, and `statusBar.right`).
 * @ko 상단바·하단 상태바의 `left` / `right` 컴포넌트/콜백에 전달되는 렌더 컨텍스트 Props입니다.
 */
export interface RedDokiaSlotRenderProps {
  /**
   * Imperative workbench controller API.
   * @ko 워크벤치 제어용 명령형 컨트롤러 API.
   */
  controller: RedDokiaController;

  /**
   * Current reactive layout state snapshot.
   * @ko 현재 워크벤치 레이아웃 상태 스냅샷.
   */
  layoutState: RedDokiaLayoutState;
}

/**
 * Declarative menu item inside a `topBar.menus` dropdown or cascading submenu.
 * @ko `topBar.menus` 드롭다운 또는 다단계 서브메뉴 내부의 개별 메뉴 항목 스키마입니다.
 */
export interface RedDokiaTopBarMenuItem {
  /**
   * Optional unique identifier of the menu item.
   * @ko 메뉴 항목의 선택적 고유 식별자.
   */
  id?: string;

  /**
   * Display label of the menu action (supports mnemonic notation such as `'File(F)'`, `'New(N)'`, `'Open(O)...'`).
   * @ko 메뉴에 표시될 항목 텍스트 (`'파일(F)'`, `'새로 만들기(N)'`, `'열기(O)...'` 등 니모닉 밑줄 표기 자동 지원).
   */
  label: string;

  /**
   * Optional leading icon for the menu item (`RedDokiaIcons.*` constant, SVG string, or framework icon).
   * @ko 항목 좌측에 표시할 선택적 아이콘 (`RedDokiaIcons.*` 상수, SVG 문자열 등).
   */
  icon?: RedDokiaIconValue;

  /**
   * Optional keyboard shortcut hint badge displayed on the right (e.g. `'Ctrl+O'`, `'Alt+Z'`).
   * @ko 항목 우측에 표시할 단축키 안내 배지 문자열 (예: `'Ctrl+O'`, `'Alt+Z'`).
   */
  shortcut?: string;

  /**
   * Disables the menu item when `true`.
   * @ko `true`일 경우 메뉴 항목을 비활성화합니다.
   */
  disabled?: boolean;

  /**
   * Styles the menu item in destructive/danger red when `true`.
   * @ko `true`일 경우 위험/삭제 동작을 나타내는 붉은 강조 스타일을 적용합니다.
   */
  danger?: boolean;

  /**
   * Renders a horizontal separator line immediately above this item when `true`.
   * @ko `true`일 경우 이 항목 바로 위에 구분선(divider)을 표시합니다.
   */
  dividerBefore?: boolean;

  /**
   * Nested child menu items rendered as a cascading submenu (`>`) on hover.
   * @ko 마우스 호버 시 우측으로 펼쳐지는 하위 서브메뉴(`>`) 항목 배열.
   */
  items?: RedDokiaTopBarMenuItem[];

  /**
   * Callback executed with the workbench `controller` when the user clicks this menu item.
   * @ko 메뉴 항목 클릭 시 `controller` 인스턴스를 인자로 받아 실행되는 콜백 함수.
   *
   * @param controller - Active workbench controller instance
   * @ko @param controller - 활성 워크벤치 컨트롤러 인스턴스
   */
  action?: (controller: RedDokiaController) => void;
}

/**
 * Top-level menu entry in `topBar.menus` (e.g. `'File(F)'`, `'Edit(E)'`, `'View(V)'`).
 * @ko 상단바(`topBar.menus`)에 표시되는 최상위 메뉴 항목(예: `'파일(F)'`, `'편집(E)'`, `'보기(V)'`) 스키마입니다.
 */
export interface RedDokiaTopBarMenu {
  /**
   * Optional unique identifier of the top-level menu.
   * @ko 최상위 메뉴의 선택적 고유 식별자.
   */
  id?: string;

  /**
   * Label shown in the top bar menu strip (e.g. `'File(F)'`, `'Edit(E)'`, `'View(V)'`).
   * @ko 상단 메뉴바 버튼에 표시될 텍스트 (예: `'파일(F)'`, `'편집(E)'`, `'보기(V)'`).
   */
  label: string;

  /**
   * Dropdown menu items opened when this menu is activated.
   * @ko 이 메뉴를 클릭하거나 호버했을 때 열리는 드롭다운 항목 목록.
   */
  items: RedDokiaTopBarMenuItem[];
}

/**
 * Declarative schema for the top workbench bar (`topBar` in {@link RedDokiaZoneLayoutSchema}).
 * @ko {@link RedDokiaZoneLayoutSchema}의 상단 툴바(`topBar`)를 선언적으로 설정하는 스키마입니다.
 */
export interface RedDokiaTopBarSchema {
  /**
   * Application title displayed in the top workbench bar.
   * @ko 상단 워크벤치 바 좌측에 표시할 애플리케이션 타이틀 텍스트.
   */
  title?: string;

  /**
   * Optional subtle monospace badge rendered next to `title` (e.g. `'v1.0.2'`, `'BETA'`).
   * @ko 상단 타이틀 옆에 표시할 선택적 모노스페이스 배지 텍스트 (예: `'v1.0.2'`, `'BETA'`).
   */
  badge?: string;

  /**
   * Brand/logo badge text shown at the leading edge of the top bar.
   * Renders as a 24×24 square for short monograms (1–2 chars) and automatically expands into a pill badge for longer labels.
   * @ko 상단 바 좌측 로고 배지에 표시할 텍스트. 1~2글자는 24×24 정사각형으로, 긴 텍스트는 필(pill) 배지로 자동 확장됩니다.
   */
  logoText?: string;

  /**
   * Declarative desktop-style menu bar items (e.g. `'File(F)'`, `'Edit(E)'`, `'View(V)'`) with cascading submenu support.
   * @ko 데이터 배열만으로 다단계 서브메뉴(`>`)와 드롭다운을 자동 생성하는 선언형 상단 메뉴바 목록.
   */
  menus?: RedDokiaTopBarMenu[];

  /**
   * Custom component or DOM mount handler rendered on the left side of the top bar (after `logoText` and `title` when present).
   * Accepts a React component, Vue component, Svelte component, or Vanilla `(slotEl, controller) => ...` handler.
   * @ko 상단 바 좌측 영역(`logoText`·`title` 우측)에 렌더링할 커스텀 컴포넌트(React/Vue/Svelte) 또는 DOM 마운트 핸들러(Vanilla).
   */
  left?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaSlotRenderProps) => any)
    | unknown;

  /**
   * Custom component or DOM mount handler rendered on the right side of the top bar.
   * Accepts a React component, Vue component, Svelte component, or Vanilla `(slotEl, controller) => ...` handler.
   * @ko 상단 바 우측 끝에 렌더링할 커스텀 컴포넌트(React/Vue/Svelte) 또는 DOM 마운트 핸들러(Vanilla).
   */
  right?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaSlotRenderProps) => any)
    | unknown;
}

/**
 * Declarative schema for the bottom workbench status bar (`statusBar` in {@link RedDokiaZoneLayoutSchema}).
 * @ko {@link RedDokiaZoneLayoutSchema}의 하단 상태 표시줄(`statusBar`)을 선언적으로 설정하는 스키마입니다.
 */
export interface RedDokiaStatusBarSchema {
  /**
   * Custom component or DOM mount handler rendered on the left side of the bottom status bar.
   * Accepts a React component, Vue component, Svelte component, or Vanilla `(slotEl, controller) => ...` handler.
   * @ko 하단 상태 표시줄 좌측 끝에 렌더링할 커스텀 컴포넌트(React/Vue/Svelte) 또는 DOM 마운트 핸들러(Vanilla).
   */
  left?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaSlotRenderProps) => any)
    | unknown;

  /**
   * Custom component or DOM mount handler rendered on the right side of the bottom status bar.
   * Accepts a React component, Vue component, Svelte component, or Vanilla `(slotEl, controller) => ...` handler.
   * @ko 하단 상태 표시줄 우측 끝에 렌더링할 커스텀 컴포넌트(React/Vue/Svelte) 또는 DOM 마운트 핸들러(Vanilla).
   */
  right?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaSlotRenderProps) => any)
    | unknown;
}

/**
 * Concise flat zone map shorthand accepted by `layout` in place of a nested split tree.
 * @ko 중첩 분할 트리 대신 `layout`에 바로 전달할 수 있는 평면 영역(Zone) 축약 레이아웃 명세입니다.
 */
export interface RedDokiaZoneLayoutSchema {
  /**
   * Top workbench bar configuration (`true` or a {@link RedDokiaTopBarSchema} object).
   * @ko 상단 워크벤치 툴바(`topBar`) 표시 여부(`true`) 또는 세부 설정 객체({@link RedDokiaTopBarSchema}).
   */
  topBar?: boolean | RedDokiaTopBarSchema;

  /**
   * Views or group/split configuration placed in the central document/content stage.
   * @ko 중앙 메인 콘텐츠/문서 영역에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 `'row' | 'col'` 분할 구조.
   */
  contents?: RedDokiaContentsZoneValue;

  /**
   * Tool views pinned to the primary upper-left peripheral `EdgeBar` rail (`edgeSlot: 'left-top'`).
   * @ko 좌측 상단 외곽 `EdgeBar` 아이콘 레일(`edgeSlot: 'left-top'`)에 고정 등록할 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  leftTopEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Tool views pinned to the secondary lower-left peripheral `EdgeBar` rail (`edgeSlot: 'left-bottom'`).
   * @ko 좌측 하단 외곽 `EdgeBar` 아이콘 레일(`edgeSlot: 'left-bottom'`)에 고정 등록할 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  leftBottomEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Tool views pinned to the primary upper-right peripheral `EdgeBar` rail (`edgeSlot: 'right-top'`).
   * @ko 우측 상단 외곽 `EdgeBar` 아이콘 레일(`edgeSlot: 'right-top'`)에 고정 등록할 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  rightTopEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Tool views pinned to the secondary lower-right peripheral `EdgeBar` rail (`edgeSlot: 'right-bottom'`).
   * @ko 우측 하단 외곽 `EdgeBar` 아이콘 레일(`edgeSlot: 'right-bottom'`)에 고정 등록할 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  rightBottomEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Tool views pinned to the bottom-left peripheral `EdgeBar` rail (`edgeSlot: 'bottom-left'`), opening in the bottom-left tool panel.
   * @ko 좌측 외곽 `EdgeBar` 레일 하단(`edgeSlot: 'bottom-left'`)에 고정 등록되어 하단 좌측 패널로 열리는 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  bottomLeftEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Tool views pinned to the bottom-right peripheral `EdgeBar` rail (`edgeSlot: 'bottom-right'`), opening in the bottom-right tool panel.
   * @ko 우측 외곽 `EdgeBar` 레일 하단(`edgeSlot: 'bottom-right'`)에 고정 등록되어 하단 우측 패널로 열리는 뷰 ID 배열 또는 에지바 그룹 옵션 객체.
   */
  bottomRightEdgeBar?: RedDokiaEdgeBarZoneValue;

  /**
   * Bottom workbench status bar configuration (`true` or a {@link RedDokiaStatusBarSchema} object).
   * @ko 하단 워크벤치 상태 표시줄(`statusBar`) 표시 여부(`true`) 또는 세부 설정 객체({@link RedDokiaStatusBarSchema}).
   */
  statusBar?: boolean | RedDokiaStatusBarSchema;

  /**
   * Custom empty-state component or DOM mount handler displayed when all closable tabs in the `contents` stage are closed.
   * @ko 본문(`contents`) 영역의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 컴포넌트 또는 DOM 마운트 핸들러.
   */
  emptyContents?:
    | RedDokiaSlotMountHandler
    | ((props: RedDokiaEmptyContentsRenderProps) => any)
    | unknown;
}

/**
 * Root layout tree definition or flat zone shorthand accepted by `layout` and layout presets.
 * @ko `layout` 및 레이아웃 프리셋의 최상위 루트로 전달되는 레이아웃 스키마(`'row' | 'col'` 분할 트리 또는 평면 영역 축약 객체) 타입입니다.
 */
export type RedDokiaLayoutSchema =
  | RedDokiaSplitSchema
  | RedDokiaZoneLayoutSchema;

/**
 * Computed pixel bounding box and render metadata for a docked group.
 * @ko 도킹 그리드 그룹의 계산된 픽셀 좌표 및 렌더링 메타데이터입니다.
 */
export interface RedDokiaGroupGeometry extends RedDokiaRect {
  /**
   * Whether the group is currently collapsed and hidden from the grid.
   * @ko 그룹이 현재 접혀서 그리드에서 숨겨진 상태인지 여부.
   */
  collapsed: boolean;

  /**
   * Reference to the underlying normalized `RedDokiaGroupNode` in the layout tree.
   * @ko 레이아웃 트리 내 원본 `RedDokiaGroupNode` 참조.
   */
  node: RedDokiaGroupNode;
}

/**
 * Computed viewport geometry and visibility state for an individual view body.
 * @ko 개별 뷰 컨텐츠 영역의 계산된 뷰포트 좌표, 가시성 및 레이어 상태입니다.
 */
export interface RedDokiaViewGeometry extends RedDokiaRect {
  /**
   * ID of the host docked or floating group currently owning this view.
   * @ko 현재 이 뷰를 소유하고 있는 도킹 그룹 또는 플로팅 그룹의 ID.
   */
  groupId: string;

  /**
   * Whether this view is currently the active visible tab in an expanded host group.
   * @ko 호스트 그룹이 펼쳐진 상태에서 현재 활성 탭으로 화면에 표시 중인지 여부.
   */
  visible: boolean;

  /**
   * Whether this view is currently hosted inside a detached floating window.
   * @ko 이 뷰가 현재 그리드에서 분리된 플로팅 창 내부에 속해 있는지 여부.
   */
  floating?: boolean;

  /**
   * Stacking order index when rendered inside a floating window layer.
   * @ko 플로팅 창 레이어에 렌더링될 때의 Z축 스태킹 순서 값.
   */
  zOrder?: number;
}

/**
 * Interactive resize sash (divider) geometry positioned between two adjacent split children.
 * @ko 인접한 두 분할 자식 노드 사이에 배치되는 리사이즈 새시(구분선) 지오메트리 정보입니다.
 */
export interface RedDokiaSashGeometry {
  /**
   * Unique identifier of the sash handle.
   * @ko 새시 핸들의 고유 식별자.
   */
  id: string;

  /**
   * ID of the parent `RedDokiaSplitNode` governed by this sash.
   * @ko 이 새시가 속한 부모 `RedDokiaSplitNode`의 ID.
   */
  splitId: string;

  /**
   * Orientation of the parent split (`'horizontal'` produces a vertical divider; `'vertical'` produces a horizontal divider).
   * @ko 부모 분할 컨테이너의 방향 (`'horizontal'`일 때 세로 구분선, `'vertical'`일 때 가로 구분선).
   */
  orientation: RedDokiaLayoutOrientation;

  /**
   * ID of the child node immediately preceding the sash.
   * @ko 새시 앞쪽(좌측 또는 상단)에 인접한 자식 노드의 ID.
   */
  beforeId: string;

  /**
   * ID of the child node immediately following the sash.
   * @ko 새시 뒤쪽(우측 또는 하단)에 인접한 자식 노드의 ID.
   */
  afterId: string;

  /**
   * Hit-box rectangle of the sash handle in pixels.
   * @ko 픽셀 단위의 새시 드래그 히트박스 영역.
   */
  rect: RedDokiaRect;
}

/**
 * State model for an in-viewport Zero-Unmount floating window hosting one or more tabs.
 * @ko 하나 이상의 탭을 담고 워크벤치 뷰포트 위에 떠 있는 Zero-Unmount 플로팅 창의 상태 모델입니다.
 */
export interface RedDokiaFloatingGroup {
  /**
   * Unique identifier of the floating window group.
   * @ko 플로팅 창 그룹의 고유 식별자.
   */
  id: string;

  /**
   * Top coordinate in pixels relative to the grid container.
   * @ko 그리드 컨테이너 기준 상단 좌표 (px).
   */
  top: number;

  /**
   * Left coordinate in pixels relative to the grid container.
   * @ko 그리드 컨테이너 기준 좌측 좌표 (px).
   */
  left: number;

  /**
   * Floating window width in pixels.
   * @ko 플로팅 창의 가로 너비 (px).
   */
  width: number;

  /**
   * Floating window height in pixels.
   * @ko 플로팅 창의 세로 높이 (px).
   */
  height: number;

  /**
   * Ordered list of view IDs hosted in this floating window.
   * @ko 이 플로팅 창에 순서대로 담긴 탭 뷰 ID 배열.
   */
  views: string[];

  /**
   * Currently active foreground view ID in this floating window.
   * @ko 플로팅 창 내에서 현재 활성화된 탭의 뷰 ID.
   */
  activeViewId: string | null;

  /**
   * Z-index stacking order among open floating windows.
   * @ko 열려 있는 플로팅 창들 간의 Z축 스태킹 순서 값.
   */
  zOrder: number;

  /**
   * Original EdgeBar slot (`edgeSlot`) if this floating window was detached from an EdgeBar panel.
   * Used to distinguish tool-window floating panels and redock them back to their originating EdgeBar slot.
   * @ko 이 플로팅 창이 외곽 EdgeBar 패널에서 분리된 경우 원래 소속되어 있던 EdgeBar 슬롯(`edgeSlot`). 도구 패널 플로팅 구분 및 원래 에지바 복귀에 사용됩니다.
   */
  originEdgeSlot?: RedDokiaEdgeSlot;

  /**
   * Preserved pixel size of the originating EdgeBar group before detaching, restored on redock.
   * @ko 분리 직전 원래 EdgeBar 그룹의 크기 값. 재도킹 시 복원에 사용됩니다.
   */
  originEdgeSize?: number;

  /**
   * Preserved size constraints of the originating EdgeBar group before detaching, restored on redock.
   * @ko 분리 직전 원래 EdgeBar 그룹의 제약 조건(`minSize`/`maxSize`/`minWidth`/`maxWidth` 등). 재도킹 시 복원에 사용됩니다.
   */
  originEdgeConstraints?: RedDokiaNodeConstraints;
}

/**
 * State descriptor for an OS-level native browser pop-out window (`window.open` portal).
 * @ko 별도 OS 브라우저 창(`window.open` 포털)으로 분리된 팝아웃 윈도우 상태 정보입니다.
 */
export interface RedDokiaPopoutWindow {
  /**
   * Optional unique identifier of the pop-out window session.
   * @ko 팝아웃 윈도우 세션의 선택적 고유 식별자.
   */
  id?: string;

  /**
   * Currently active view ID rendered inside the pop-out window.
   * @ko 팝아웃 창 내부에 현재 활성 표시 중인 뷰 ID.
   */
  viewId: string;

  /**
   * Optional ordered list of all view IDs hosted in a multi-tab pop-out window.
   * @ko 다중 탭 팝아웃 창일 경우 내부에 포함된 전체 뷰 ID 목록.
   */
  views?: string[];

  /**
   * Initial or current width of the pop-out window in pixels.
   * @ko 팝아웃 창의 가로 너비 (px).
   */
  width: number;

  /**
   * Initial or current height of the pop-out window in pixels.
   * @ko 팝아웃 창의 세로 높이 (px).
   */
  height: number;

  /**
   * Original EdgeBar slot (`edgeSlot`) if this pop-out originated from an EdgeBar panel or EdgeBar-origin floating window.
   * @ko 이 팝아웃 창이 에지바 패널(또는 에지바 출신 플로팅 창)에서 분리된 경우 원래 소속되어 있던 EdgeBar 슬롯(`edgeSlot`).
   */
  originEdgeSlot?: RedDokiaEdgeSlot;

  /**
   * Preserved pixel size of the originating EdgeBar group before pop-out, restored on redock.
   * @ko 팝아웃 직전 원래 EdgeBar 그룹의 크기 값. 재도킹 시 복원에 사용됩니다.
   */
  originEdgeSize?: number;

  /**
   * Preserved size constraints of the originating EdgeBar group before pop-out, restored on redock.
   * @ko 팝아웃 직전 원래 EdgeBar 그룹의 제약 조건. 재도킹 시 복원에 사용됩니다.
   */
  originEdgeConstraints?: RedDokiaNodeConstraints;
}

/**
 * Complete output of the headless layout geometry solver for a given container viewport.
 * @ko 주어진 컨테이너 뷰포트 크기에 대해 헤드리스 지오메트리 솔버가 산출한 전체 좌표 계산 결과입니다.
 */
export interface RedDokiaSolvedGeometry {
  /**
   * Bounding rectangles indexed by layout node ID (`RedDokiaSplitNode` and `RedDokiaGroupNode`).
   * @ko 모든 레이아웃 노드(`RedDokiaSplitNode`, `RedDokiaGroupNode`) ID별 픽셀 영역 맵.
   */
  nodeRects: Record<string, RedDokiaRect>;

  /**
   * Computed group geometries indexed by `RedDokiaGroupNode` ID.
   * @ko 그룹 노드 ID별 상세 그룹 지오메트리 맵.
   */
  groupRects: Record<string, RedDokiaGroupGeometry>;

  /**
   * Computed view content geometries indexed by view ID (including docked and floating views).
   * @ko 도킹·플로팅 뷰를 모두 포함한 뷰 ID별 컨텐츠 뷰포트 지오메트리 맵.
   */
  viewRects: Record<string, RedDokiaViewGeometry>;

  /**
   * Interactive 1D sash handles between visible split children.
   * @ko 화면에 표시되는 분할 자식 노드들 사이의 1축 리사이즈 새시 목록.
   */
  sashes: RedDokiaSashGeometry[];
}

/**
 * Eight-way cardinal and diagonal resize handle directions on floating windows.
 * @ko 플로팅 창 테두리 및 모서리의 8방향 리사이즈 핸들 방향입니다.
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
 * Classification of drop target resolved during tab or group drag-and-dock hit-testing.
 * @ko 탭 또는 그룹 드래그 중 히트 테스터가 판별한 드롭 대상 종류입니다.
 */
type DockHitKind =
  | 'none'
  | 'group-zone'
  | 'edge-slot'
  | 'tab-bar'
  | 'root-zone'
  | 'floating-group'
  | 'tear-off-float';

/**
 * Resolved drop target and preview overlay rectangle returned by the drag-and-dock hit-tester.
 * @ko 드래그 앤 도킹 히트 테스터가 반환하는 드롭 타겟 상세 정보 및 프리뷰 사각형 좌표입니다.
 */
export interface DockHitTarget {
  /**
   * Resolved hit target category.
   * @ko 판별된 드롭 타겟 유형.
   */
  kind: DockHitKind;

  /**
   * Target docked or floating group ID when hovering over a group or tab bar, otherwise `null`.
   * @ko 그룹 영역이나 탭 바 위에 위치할 때의 대상 그룹 ID (해당 없으면 `null`).
   */
  groupId: string | null;

  /**
   * Directional split/center drop zone when `kind` is `'group-zone'` or `'root-zone'`.
   * @ko 그룹 분할 또는 최외곽 루트 분할 시의 드롭 방향 영역 (`'center'`, `'left'`, `'right'`, `'top'`, `'bottom'`).
   */
  zone: RedDokiaDockZone | null;

  /**
   * Target peripheral edge slot when hovering over an edge bar (`kind === 'edge-slot'`).
   * @ko 외곽 사이드바/하단 바 슬롯 위에 드롭할 때의 대상 `RedDokiaEdgeSlot` (해당 없으면 `null`).
   */
  edgeSlot: RedDokiaEdgeSlot | null;

  /**
   * Zero-based insertion index when reordering or inserting directly into a tab bar.
   * @ko 탭 바 내부의 특정 순서 위치로 삽입할 때의 0 기반 인덱스 (해당 없으면 `null`).
   */
  tabInsertIndex: number | null;

  /**
   * Bounding box in pixels used to render the translucent dock drop preview overlay.
   * @ko 반투명 도킹 드롭 가이드 프리뷰를 렌더링할 픽셀 영역 좌표.
   */
  previewRect: RedDokiaRect;
}

/**
 * Payload emitted via `onViewResize` whenever a visible view's pixel dimensions change.
 * @ko 표시 중인 뷰의 픽셀 크기가 변경될 때 `onViewResize` 콜백으로 전달되는 리사이즈 이벤트 페이로드입니다.
 */
export interface RedDokiaResizeEvent {
  /**
   * ID of the resized view.
   * @ko 크기가 변경된 뷰의 고유 ID.
   */
  viewId: string;

  /**
   * ID of the group currently hosting the view.
   * @ko 해당 뷰를 호스팅하고 있는 그룹의 ID.
   */
  groupId: string;

  /**
   * Updated top offset in pixels.
   * @ko 변경된 상단 오프셋 좌표 (px).
   */
  top: number;

  /**
   * Updated left offset in pixels.
   * @ko 변경된 좌측 오프셋 좌표 (px).
   */
  left: number;

  /**
   * Updated content width in pixels.
   * @ko 변경된 컨텐츠 가로 너비 (px).
   */
  width: number;

  /**
   * Updated content height in pixels.
   * @ko 변경된 컨텐츠 세로 높이 (px).
   */
  height: number;

  /**
   * Persistent host DOM element (`div.rd-view-host`) containing this view's mounted content (works across docked, floating, and pop-out windows).
   * @ko 이 뷰가 마운트된 영구 호스트 DOM 엘리먼트(`div.rd-view-host`). 도킹·플로팅·OS 팝아웃 창 어디서든 `element?.querySelector(...)`로 내부 DOM에 직접 접근할 수 있습니다.
   */
  element: HTMLElement | null;
}

/**
 * Built-in base theme palette identifier (`'dark'` or `'light'`).
 * @ko 커스텀 테마가 상속할 수 있는 내장 베이스 테마 팔레트 식별자입니다 (`'dark'` 또는 `'light'`).
 */
export type RedDokiaBaseThemeId = 'dark' | 'light';

/**
 * Custom theme entry registered via `themes` prop — inherits from `base` (`'dark'` or `'light'`) and overrides `themeTokens` when active.
 * @ko `themes` prop에 등록하는 커스텀 테마 정의 타입입니다. `base`(`'dark'` 또는 `'light'`) 팔레트를 상속하며, 해당 테마가 활성일 때 공통 `themeTokens`보다 우선 적용됩니다.
 */
export interface RedDokiaCustomThemeDefinition
  extends Partial<Omit<RedDokiaTheme, 'id'>> {
  /**
   * Built-in base theme palette to inherit (`'dark'` by default; `'light'` when overriding `'light'`).
   * @ko 상속할 내장 베이스 테마 팔레트입니다 (기본값 `'dark'`, `'light'` 키 오버라이드 시 `'light'`).
   */
  base?: RedDokiaBaseThemeId;
}

/**
 * Design-token theme definition controlling workbench colors, spacing, typography, and island geometry.
 * @ko 워크벤치의 배경색, 강조색, 타이포그래피, 아일랜드 간격 및 곡률 등 디자인 토큰을 정의하는 테마 인터페이스입니다.
 */
export interface RedDokiaTheme {
  /**
   * Unique theme identifier (e.g. `'dark'`, `'light'`, or custom theme key).
   * @ko 테마의 고유 식별자 (예: `'dark'`, `'light'` 또는 커스텀 테마 ID).
   */
  id: string;

  /**
   * Built-in base theme palette inherited by this theme (`'dark'` or `'light'`).
   * @ko 이 테마가 기본 팔레트·대비를 상속하는 내장 베이스 테마 (`'dark'` 또는 `'light'`).
   */
  base?: RedDokiaBaseThemeId;

  /**
   * Gap in pixels between island panel groups (`0` for flush borders).
   * @ko 아일랜드 패널 그룹 사이의 간격 (px 단위, `0`이면 밀착 레이아웃).
   */
  islandGap: number;

  /**
   * Outer workbench shell background color (`--rd-shell-bg`).
   * @ko 워크벤치 최외곽 셸 배경색 (`--rd-shell-bg`).
   */
  shellBg?: string;

  /**
   * TopBar background color (`--rd-topbar-bg`).
   * @ko 상단 바(`topBar`) 배경색 (`--rd-topbar-bg`).
   */
  topBarBg?: string;

  /**
   * Peripheral EdgeBar rail background color (`--rd-edgebar-bg`).
   * @ko 좌·우 외곽 사이드 레일 배경색 (`--rd-edgebar-bg`).
   */
  edgeBarBg?: string;

  /**
   * Tab group header bar background color (`--rd-group-header-bg`).
   * @ko 탭 그룹 상단 헤더 바 배경색 (`--rd-group-header-bg`).
   */
  groupHeaderBg?: string;

  /**
   * Central contents group background color (`--rd-contents-bg`).
   * @ko 중앙 본문(`contents`) 그룹 컨텐츠 영역 배경색 (`--rd-contents-bg`).
   */
  contentsBg?: string;

  /**
   * Tool panel content background color (`--rd-panel-bg`).
   * @ko 도구 패널 컨텐츠 영역 배경색 (`--rd-panel-bg`).
   */
  panelBg?: string;

  /**
   * Primary border and divider stroke color (`--rd-border`).
   * @ko 기본 테두리 및 구분선 색상 (`--rd-border`).
   */
  border?: string;

  /**
   * Primary brand accent color used for active indicators and focus rings (`--rd-accent`).
   * @ko 활성 탭 인디케이터 및 포커스 링에 사용되는 주 강조색 (`--rd-accent`).
   */
  accent?: string;

  /**
   * Secondary accent color (`--rd-accent-secondary`).
   * @ko 보조 포인트 강조색 (`--rd-accent-secondary`).
   */
  accentSecondary?: string;

  /**
   * Primary foreground text color (`--rd-text-main`).
   * @ko 기본 본문 텍스트 색상 (`--rd-text-main`).
   */
  textMain?: string;

  /**
   * Muted/secondary foreground text color (`--rd-text-muted`).
   * @ko 비활성 탭 및 보조 설명 텍스트 색상 (`--rd-text-muted`).
   */
  textMuted?: string;

  /**
   * Active tab pill background color (`--rd-tab-active-bg`).
   * @ko 선택된 활성 탭의 배경색 (`--rd-tab-active-bg`).
   */
  tabActiveBg?: string;

  /**
   * Border radius CSS value for island panel groups (`--rd-island-radius`, e.g. `'10px'`).
   * @ko 아일랜드 패널 그룹 모서리 곡률 CSS 값 (`--rd-island-radius`, 예: `'10px'`).
   */
  islandRadius?: string;

  /**
   * Sans-serif UI font family stack (`--rd-font-sans`).
   * @ko UI 기본 산세리프 폰트 패밀리 (`--rd-font-sans`).
   */
  fontSans?: string;

  /**
   * Monospace font family stack for shortcuts, badges, and metrics (`--rd-font-mono`).
   * @ko 단축키 배지 및 수치 표시에 사용되는 고정폭 폰트 패밀리 (`--rd-font-mono`).
   */
  fontMono?: string;

  /**
   * Semantic warning indicator color (`--rd-warning`).
   * @ko 경고 상태 시맨틱 색상 (`--rd-warning`).
   */
  warning?: string;

  /**
   * Semantic danger/destructive action color (`--rd-danger`).
   * @ko 위험/삭제 액션 시맨틱 색상 (`--rd-danger`).
   */
  danger?: string;
}

/**
 * Descriptor registering a panel or document view's metadata, constraints, and component renderer.
 * @ko 개별 패널 또는 문서 뷰의 메타데이터, 탭 동작 옵션, 크기 제약 및 컴포넌트 렌더러를 정의하는 스키마입니다.
 */
export interface RedDokiaViewSchema<TParams = Record<string, any>> {
  /**
   * Unique identifier of the view instance.
   * @ko 뷰 인스턴스의 고유 식별자.
   */
  id: string;

  /**
   * Optional base view template ID used to resolve renderer/component definitions for dynamically spawned instances.
   * @ko 동적으로 생성된 인스턴스가 기반 렌더러/컴포넌트 정의를 상속받을 원본 템플릿 뷰 ID.
   */
  templateId?: string;

  /**
   * Display title shown on the tab and edge bar button (defaults to a humanized label derived from `id` when omitted).
   * @ko 탭 헤더 및 엣지 바 버튼에 표시되는 뷰 제목 (생략 시 `id`로부터 자동 생성).
   */
  title?: string;

  /**
   * Icon rendered alongside the view title (`RedDokiaIcons.*` constant, built-in icon name, inline SVG, DOM node, or framework icon component).
   * @ko 뷰 제목 옆에 표시되는 아이콘 (`RedDokiaIcons.*` 상수, 내장 아이콘 이름, 인라인 SVG, DOM 노드 또는 프레임워크 아이콘 컴포넌트).
   */
  icon?: RedDokiaIconValue;

  /**
   * Optional counter or status badge displayed on the tab and edge-bar button.
   * @ko 탭 헤더 및 엣지 바 버튼에 표시할 선택적 카운터 또는 상태 배지.
   */
  badge?: string | number;

  /**
   * Whether the user can close this view tab (`true` by default).
   * @ko 사용자가 이 탭을 닫을 수 있는지 여부 (기본값 `true`).
   */
  closable?: boolean;

  /**
   * Optional per-view close guard executed before closing this tab.
   * When defined, takes precedence over the global `onBeforeCloseView` callback; return `false` or a `Promise<false>` to abort closing.
   * @ko 이 탭을 닫기 직전에 실행되는 뷰 개별 닫기 가드입니다. 정의된 경우 글로벌 `onBeforeCloseView`보다 우선 실행되며, `false` 또는 `Promise<false>`를 반환하면 닫기가 취소됩니다.
   *
   * @param viewId - View ID being closed
   * @ko @param viewId - 닫기를 요청받은 대상 뷰 ID
   * @param viewSchema - Current resolved view schema
   * @ko @param viewSchema - 대상 뷰의 현재 `RedDokiaViewSchema` 명세
   * @returns `true` to allow closing, or `false` (or `Promise<false>`) to cancel
   * @ko @returns 닫기를 허용하면 `true`, 취소하려면 `false` (또는 `Promise<false>`)
   */
  onBeforeClose?: (
    viewId: string,
    viewSchema?: RedDokiaViewSchema
  ) => boolean | Promise<boolean>;

  /**
   * Marks the view as having unsaved changes (displays a dirty indicator dot on the tab).
   * @ko 저장되지 않은 변경사항이 있음을 나타내는 더티(dirty) 인디케이터 표시 여부.
   */
  dirty?: boolean;

  /**
   * Pins the tab to the leading edge of its group tab bar and prevents accidental closing.
   * @ko 탭을 그룹 탭 바 좌측 상단에 고정하고 실수로 닫히는 것을 방지할지 여부.
   */
  pinned?: boolean;

  /**
   * Minimum content width constraint in pixels contributed to its host group.
   * @ko 호스트 그룹에 전파되는 뷰 최소 가로 너비 제약 (px).
   */
  minWidth?: number;

  /**
   * Maximum content width constraint in pixels contributed to its host group.
   * @ko 호스트 그룹에 전파되는 뷰 최대 가로 너비 제약 (px).
   */
  maxWidth?: number;

  /**
   * Minimum content height constraint in pixels contributed to its host group.
   * @ko 호스트 그룹에 전파되는 뷰 최소 세로 높이 제약 (px).
   */
  minHeight?: number;

  /**
   * Maximum content height constraint in pixels contributed to its host group.
   * @ko 호스트 그룹에 전파되는 뷰 최대 세로 높이 제약 (px).
   */
  maxHeight?: number;

  /**
   * Mounts the view component immediately even before its tab is first activated (`false` = lazy mount on first activation).
   * @ko 탭이 최초 활성화되기 전에도 즉시 마운트할지 여부 (기본값 `false`: 최초 활성화 시 지연 마운트 후 Zero-Unmount 유지).
   */
  eagerMount?: boolean;

  /**
   * Custom serializable parameters passed into the view's `component`.
   * @ko 뷰의 `component`로 전달되는 사용자 정의 직렬화 가능 파라미터 객체.
   */
  params?: TParams;

  /**
   * Per-view right-click tab context menu configuration (static array, resolver callback, or `{ mode, items }`).
   * Takes precedence over the global `tabContextMenu` prop for this view and any dynamic tabs cloned from it via `templateId`.
   * @ko 이 뷰(및 `templateId`로 복제된 동적 탭) 전용 탭 우클릭 컨텍스트 메뉴 설정(정적 배열, 콜백 함수, 또는 `{ mode, items }` 객체). 정의되어 있으면 전역 `tabContextMenu`보다 우선 적용됩니다.
   */
  tabContextMenu?: RedDokiaTabContextMenuOption;

  /**
   * Per-view custom component or DOM mount handler rendered on the right side of the host group header bar when this view is active.
   * Takes precedence over the global `groupActions` prop for this view and any dynamic tabs cloned from it via `templateId`.
   * @ko 이 뷰(및 `templateId`로 복제된 동적 탭)가 그룹의 활성 탭일 때 그룹 헤더 우측에 렌더링할 개별 뷰 전용 액션 슬롯입니다. 정의되어 있으면 전역 `groupActions`보다 우선 적용됩니다.
   */
  groupActions?: RedDokiaGroupActionsSlot;

  /**
   * Component or mount handler used to render this view's content body across React, Vue, Svelte, or Vanilla environments.
   * @ko 이 뷰의 본문 컨텐츠를 렌더링할 컴포넌트 또는 DOM 마운트 핸들러 (React, Vue, Svelte, Vanilla 전 환경 단일 인터페이스).
   */
  component?: RedDokiaViewComponent<TParams>;
}

/**
 * Options accepted by `controller.openView(viewId, options)` when opening an existing or dynamic runtime view.
 * @ko `controller.openView(viewId, options)` 호출 시 기존 뷰 또는 동적 런타임 뷰를 열기 위한 세부 옵션입니다.
 */
export interface RedDokiaOpenViewOptions<TParams = Record<string, any>> {
  /**
   * Explicit destination group ID where the view tab should be opened.
   * @ko 뷰 탭을 열 대상 그룹의 명시적 ID.
   */
  targetGroupId?: string;

  /**
   * Base registered view ID to inherit `component` and default metadata from.
   * @ko 렌더러(`component`)와 기본 메타데이터를 상속받을 원본 템플릿 뷰 ID.
   */
  templateId?: string;

  /**
   * Override tab title for the opened view.
   * @ko 열리는 뷰에 적용할 탭 제목 오버라이드.
   */
  title?: string;

  /**
   * Override icon for the opened view (`RedDokiaIcons.*` constant, built-in icon name, inline SVG, DOM node, or framework icon component).
   * @ko 열리는 뷰에 적용할 아이콘 오버라이드 (`RedDokiaIcons.*` 상수, 내장 아이콘 이름, 인라인 SVG, DOM 노드 또는 프레임워크 아이콘 컴포넌트).
   */
  icon?: RedDokiaIconValue;

  /**
   * Override badge value for the opened view.
   * @ko 열리는 뷰에 적용할 배지 텍스트 또는 숫자.
   */
  badge?: string | number;

  /**
   * Whether the opened tab can be closed by the user.
   * @ko 사용자가 이 탭을 닫을 수 있는지 여부.
   */
  closable?: boolean;

  /**
   * Initial unsaved-changes (`dirty`) indicator state.
   * @ko 초기 미저장 변경사항(`dirty`) 표시 여부.
   */
  dirty?: boolean;

  /**
   * Whether to open the tab in a pinned state.
   * @ko 탭을 고정(pinned) 상태로 열지 여부.
   */
  pinned?: boolean;

  /**
   * Minimum content width in pixels.
   * @ko 뷰 최소 가로 너비 (px).
   */
  minWidth?: number;

  /**
   * Maximum content width in pixels.
   * @ko 뷰 최대 가로 너비 (px).
   */
  maxWidth?: number;

  /**
   * Minimum content height in pixels.
   * @ko 뷰 최소 세로 높이 (px).
   */
  minHeight?: number;

  /**
   * Maximum content height in pixels.
   * @ko 뷰 최대 세로 높이 (px).
   */
  maxHeight?: number;

  /**
   * Custom parameters passed to the view renderer and persisted in layout snapshots.
   * @ko 뷰 렌더러에 전달되고 레이아웃 스냅샷에 직렬화 보존되는 커스텀 파라미터.
   */
  params?: TParams;

  /**
   * Runtime component or mount handler for dynamically registered views.
   * @ko 동적으로 열리는 뷰에 연결할 런타임 컴포넌트 또는 마운트 핸들러.
   */
  component?: RedDokiaViewComponent<TParams>;
}

/**
 * Partial mutable metadata patch accepted by `controller.updateView(viewId, patch)` and persisted in `runtimeViews`.
 * @ko `controller.updateView(viewId, patch)`로 부분 갱신하거나 `runtimeViews` 스냅샷에 직렬화되는 뷰 메타데이터 패치 타입입니다.
 */
export type RedDokiaViewMetadataPatch<TParams = Record<string, any>> = Partial<
  Pick<
    RedDokiaViewSchema<TParams>,
    | 'templateId'
    | 'title'
    | 'icon'
    | 'badge'
    | 'closable'
    | 'dirty'
    | 'pinned'
    | 'minWidth'
    | 'maxWidth'
    | 'minHeight'
    | 'maxHeight'
    | 'params'
  >
>;

/**
 * Complete runtime state of a RedDokia workbench layout instance.
 * @ko RedDokia 워크벤치 레이아웃 인스턴스의 전체 런타임 상태 모델입니다.
 */
export interface RedDokiaLayoutState {
  /**
   * Active theme ID currently applied to the workbench.
   * @ko 현재 워크벤치에 적용된 활성 테마 ID.
   */
  themeId: string;

  /**
   * Visibility flags for the peripheral left and right edge bars.
   * @ko 좌·우 외곽 엣지 바의 표시 상태 플래그.
   */
  edgeBars: {
    /**
     * Whether the left peripheral EdgeBar rail is visible.
     * @ko 좌측 외곽 EdgeBar 레일 표시 여부.
     */
    left: boolean;
    /**
     * Whether the right peripheral EdgeBar rail is visible.
     * @ko 우측 외곽 EdgeBar 레일 표시 여부.
     */
    right: boolean;
    /**
     * Whether EdgeBar rail buttons display tool window title labels underneath their icons.
     * @ko EdgeBar 아이콘 아래에 도구 창 이름 라벨을 함께 표시할지 여부.
     */
    showLabels?: boolean;
  };

  /**
   * ID of the currently focused docked or floating group.
   * @ko 현재 포커스를 가진 활성 도킹 또는 플로팅 그룹의 ID.
   */
  activeGroupId: string;

  /**
   * ID of the currently maximized (Zen Mode) docked group, or `null` when in normal split view.
   * @ko 현재 전체 최대화(Zen Mode)된 도킹 그룹의 ID (일반 분할 상태일 때는 `null`).
   */
  maximizedGroupId: string | null;

  /**
   * Root `RedDokiaSplitNode` of the normalized docked layout tree.
   * @ko 정규화된 도킹 그리드 레이아웃 트리의 최상위 루트 `RedDokiaSplitNode`.
   */
  rootGrid: RedDokiaSplitNode;

  /**
   * Open Zero-Unmount floating window groups layered above the grid.
   * @ko 그리드 상단 레이어에 열려 있는 Zero-Unmount 플로팅 창 그룹 목록.
   */
  floatingGroups?: RedDokiaFloatingGroup[];

  /**
   * Runtime metadata overrides and dynamically spawned view patches indexed by view ID.
   * @ko 런타임에 수정되었거나 동적 생성된 뷰들의 메타데이터 패치 맵 (뷰 ID 기준).
   */
  runtimeViews?: Record<string, RedDokiaViewMetadataPatch>;
}

/**
 * Versioned JSON payload produced by snapshot serialization (`exportLayoutJson` / `localStorage`).
 * @ko 레이아웃 직렬화(`exportLayoutJson` 및 `localStorage` 자동 저장)가 생성하는 버전 포함 스냅샷 구조체입니다.
 */
export interface RedDokiaSerializedSnapshot {
  /**
   * Brand sentinel confirming the JSON object is a valid RedDokia layout snapshot.
   * @ko 유효한 RedDokia 레이아웃 스냅샷임을 식별하는 브랜드 마커 (`true`).
   */
  __reddokiaSnapshot: true;

  /**
   * Snapshot format/application storage version string.
   * @ko 스냅샷 포맷 및 호스트 스토리지 버전 문자열.
   */
  version: string;

  /**
   * Persisted active theme ID.
   * @ko 저장된 활성 테마 ID.
   */
  themeId: string;

  /**
   * Persisted edge-bar visibility state.
   * @ko 저장된 좌·우 엣지 바 표시 여부.
   */
  edgeBars: {
    /**
     * Persisted visibility of the left peripheral EdgeBar rail.
     * @ko 저장된 좌측 외곽 EdgeBar 레일 표시 여부.
     */
    left: boolean;
    /**
     * Persisted visibility of the right peripheral EdgeBar rail.
     * @ko 저장된 우측 외곽 EdgeBar 레일 표시 여부.
     */
    right: boolean;
    /**
     * Persisted visibility of tool window title labels on EdgeBar rails.
     * @ko 저장된 EdgeBar 도구 창 이름 라벨 표시 여부.
     */
    showLabels?: boolean;
  };

  /**
   * Persisted focused group ID.
   * @ko 저장된 포커스 활성 그룹 ID.
   */
  activeGroupId: string;

  /**
   * Persisted root `RedDokiaSplitNode` of the docked layout tree.
   * @ko 저장된 도킹 그리드 루트 `RedDokiaSplitNode` 트리.
   */
  rootGrid: RedDokiaSplitNode;

  /**
   * Persisted floating window groups.
   * @ko 저장된 플로팅 창 그룹 배열.
   */
  floatingGroups?: RedDokiaFloatingGroup[];

  /**
   * Persisted runtime view metadata patches (icons/components excluded if non-serializable).
   * @ko 직렬화 가능한 런타임 뷰 메타데이터 패치 맵.
   */
  runtimeViews?: Record<string, RedDokiaViewMetadataPatch>;
}

/**
 * Lookup result returned when scanning the layout tree for peripheral `RedDokiaEdgeSlot` groups and side columns.
 * @ko 레이아웃 트리에서 좌·우 사이드 컬럼 및 외곽 `RedDokiaEdgeSlot` 그룹 노드를 탐색한 스캔 결과입니다.
 */
export interface EdgeGroupsScanResult {
  /**
   * Left vertical tool column split node, if present.
   * @ko 좌측 사이드바 세로 분할 컬럼 노드 (없으면 `null`).
   */
  leftCol: RedDokiaSplitNode | null;
  /**
   * Group bound to the `'left-top'` edge slot, if present.
   * @ko `'left-top'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  leftTopEdgeBar: RedDokiaGroupNode | null;
  /**
   * Group bound to the `'left-bottom'` edge slot, if present.
   * @ko `'left-bottom'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  leftBottomEdgeBar: RedDokiaGroupNode | null;
  /**
   * Right vertical tool column split node, if present.
   * @ko 우측 사이드바 세로 분할 컬럼 노드 (없으면 `null`).
   */
  rightCol: RedDokiaSplitNode | null;
  /**
   * Group bound to the `'right-top'` edge slot, if present.
   * @ko `'right-top'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  rightTopEdgeBar: RedDokiaGroupNode | null;
  /**
   * Group bound to the `'right-bottom'` edge slot, if present.
   * @ko `'right-bottom'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  rightBottomEdgeBar: RedDokiaGroupNode | null;
  /**
   * Bottom horizontal tool row split node, if present.
   * @ko 하단 패널 가로 분할 로우 노드 (없으면 `null`).
   */
  bottomRow: RedDokiaSplitNode | null;
  /**
   * Group bound to the `'bottom-left'` edge slot, if present.
   * @ko `'bottom-left'` 하단 좌측 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  bottomLeftEdgeBar: RedDokiaGroupNode | null;
  /**
   * Group bound to the `'bottom-right'` edge slot, if present.
   * @ko `'bottom-right'` 하단 우측 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  bottomRightEdgeBar: RedDokiaGroupNode | null;
}

/**
 * Locale code supported by RedDokia. Built-in dictionaries are provided for `'ko'` (Korean), `'en'` (English), and `'ja'` (Japanese), and any custom locale code (e.g. `'fr'`, `'zh-CN'`, `'de'`) is also accepted with `localeStrings` (falling back to `'en'` for unspecified keys).
 * @ko RedDokia의 UI 언어 로케일 코드입니다. `'ko'`(한국어), `'en'`(영어), `'ja'`(일본어) 3개국어가 기본 내장되어 있으며, `'fr'`, `'zh-CN'`, `'de'` 등 임의의 커스텀 언어 코드도 `localeStrings`와 함께 사용할 수 있습니다 (미지정 키는 `'en'`으로 폴백).
 */
export type RedDokiaLocale = 'ko' | 'en' | 'ja' | (string & {});

/**
 * Custom UI string overrides passed to `localeStrings`: either a flat partial dictionary applied to every locale, or a per-locale map (e.g. `{ ko, en, ja, fr, 'zh-CN' }`) applied only when that locale is active.
 * @ko `localeStrings`에 전달하는 UI 문자열 오버라이드 타입입니다. 모든 언어에 공통 적용되는 단일 부분 객체 또는 임의의 언어 코드별 맵(`{ ko, en, ja, fr, 'zh-CN' }` 등) 모두 지원합니다.
 */
export type RedDokiaLocaleOverrides =
  | Partial<RedDokiaLocaleStrings>
  | Record<string, Partial<RedDokiaLocaleStrings> | undefined>;

/**
 * Complete dictionary of localizable UI labels, tooltips, and context menu items used across RedDokia.
 * Pass a {@link RedDokiaLocaleOverrides} (flat partial object or per-locale `{ ko, en, ja }` map) via `localeStrings` on `RedDokia` to customize individual strings.
 * @ko RedDokia 전반의 툴팁 및 컨텍스트 메뉴에 사용되는 다국어 UI 문자열 사전 인터페이스입니다. `RedDokia`의 `localeStrings` prop에 단일 부분 객체 또는 언어별 맵({@link RedDokiaLocaleOverrides})을 전달하여 원하는 문구만 개별 커스터마이징할 수 있습니다.
 */
export interface RedDokiaLocaleStrings {
  /**
   * Tooltip displayed on a pinned tab icon.
   * @ko 고정된 탭 아이콘에 표시되는 툴팁.
   */
  pinnedTooltip: string;

  /**
   * Tooltip displayed on the close indicator of a dirty closable tab.
   * @ko 저장되지 않은 닫기 가능 탭의 닫기 인디케이터 툴팁.
   */
  dirtyClosableTooltip: string;

  /**
   * Tooltip displayed on a non-closable dirty tab indicator.
   * @ko 닫을 수 없는 미저장 탭 인디케이터 툴팁.
   */
  dirtyTooltip: string;

  /**
   * Tooltip displayed on a tab close button.
   * @ko 탭 닫기 버튼 툴팁.
   */
  closeTabTooltip: string;

  /**
   * Tooltip displayed on the tab overflow dropdown button.
   * @ko 넘치는 탭 목록 드롭다운 버튼 툴팁.
   */
  overflowTabsTooltip: string;

  /**
   * Tooltip displayed on the button that restores a maximized group.
   * @ko 최대화된 그룹을 원래 크기로 복원하는 버튼 툴팁.
   */
  restoreGroupTooltip: string;

  /**
   * Tooltip displayed on the button that collapses an EdgeBar tool panel.
   * @ko 외곽 에지바 도구 패널을 접는 버튼 툴팁.
   */
  collapsePanelTooltip: string;

  /**
   * Tooltip displayed on a locked group badge.
   * @ko 잠긴 그룹 배지에 표시되는 툴팁.
   */
  lockedGroupTooltip: string;

  /**
   * Primary heading displayed when the contents stage has no open tabs.
   * @ko 본문 영역에 열린 탭이 없을 때 표시되는 기본 안내 제목.
   */
  emptyContentsMessage: string;

  /**
   * Secondary helper message displayed when the contents stage has no open tabs.
   * @ko 본문 영역에 열린 탭이 없을 때 표시되는 보조 안내 문구.
   */
  emptyContentsSubMessage: string;

  /**
   * Tooltip displayed on resize sash handles.
   * @ko 분할 크기 조절 새시 핸들 툴팁.
   */
  sashResizeTooltip: string;

  /**
   * Context menu label for pinning a tab.
   * @ko 탭 고정 컨텍스트 메뉴 라벨.
   */
  pinTab: string;

  /**
   * Context menu label for unpinning a tab.
   * @ko 탭 고정 해제 컨텍스트 메뉴 라벨.
   */
  unpinTab: string;

  /**
   * Context menu label for closing the target tab.
   * @ko 대상 탭 닫기 컨텍스트 메뉴 라벨.
   */
  closeTab: string;

  /**
   * Context menu label for closing all other tabs in the group.
   * @ko 현재 그룹의 다른 탭 모두 닫기 컨텍스트 메뉴 라벨.
   */
  closeOtherTabs: string;

  /**
   * Context menu label for closing all tabs to the right of the target tab.
   * @ko 대상 탭 우측의 모든 탭 닫기 컨텍스트 메뉴 라벨.
   */
  closeTabsToRight: string;

  /**
   * Context menu label for closing all saved (non-dirty) tabs in the group.
   * @ko 저장된(미수정) 탭 모두 닫기 컨텍스트 메뉴 라벨.
   */
  closeSavedTabs: string;

  /**
   * Context menu label for closing all closable tabs in the group.
   * @ko 그룹 내 닫기 가능한 모든 탭 닫기 컨텍스트 메뉴 라벨.
   */
  closeAllTabs: string;

  /**
   * Context menu label for splitting and moving the tab to the right.
   * @ko 탭을 우측 분할 그룹으로 이동하는 컨텍스트 메뉴 라벨.
   */
  splitRightMove: string;

  /**
   * Context menu label for splitting and moving the tab downward.
   * @ko 탭을 하단 분할 그룹으로 이동하는 컨텍스트 메뉴 라벨.
   */
  splitDownMove: string;

  /**
   * Context menu label for re-docking a single floating tab back into the grid.
   * @ko 단일 플로팅 탭을 그리드로 다시 도킹하는 컨텍스트 메뉴 라벨.
   */
  redockToGrid: string;

  /**
   * Context menu label for re-docking an entire floating group back into the grid.
   * @ko 플로팅 그룹 전체를 그리드로 다시 도킹하는 컨텍스트 메뉴 라벨.
   */
  redockGroupToGrid: string;

  /**
   * Context menu label for detaching a tab into a floating window.
   * @ko 탭을 플로팅 창으로 분리하는 컨텍스트 메뉴 라벨.
   */
  floatWindow: string;

  /**
   * Context menu label for detaching an entire group into a floating window.
   * @ko 그룹 전체를 플로팅 창으로 분리하는 컨텍스트 메뉴 라벨.
   */
  floatGroupWindow: string;

  /**
   * Context menu label for opening a tab in a native OS pop-out window.
   * @ko 탭을 별도 OS 팝아웃 창으로 분리하는 컨텍스트 메뉴 라벨.
   */
  popoutWindow: string;

  /**
   * Context menu label for opening an entire group in a native OS pop-out window.
   * @ko 그룹 전체를 별도 OS 팝아웃 창으로 분리하는 컨텍스트 메뉴 라벨.
   */
  popoutGroupWindow: string;

  /**
   * Context menu label for toggling group Zen Mode maximize/restore.
   * @ko 그룹 최대화/복원 토글 컨텍스트 메뉴 라벨.
   */
  maximizeRestoreGroup: string;

  /**
   * Context menu label for collapsing an EdgeBar tool panel.
   * @ko 에지바 도구 패널 접기 컨텍스트 메뉴 라벨.
   */
  collapsePanel: string;

  /**
   * Context menu label for locking a group.
   * @ko 그룹 잠금 컨텍스트 메뉴 라벨.
   */
  lockGroup: string;

  /**
   * Context menu label for unlocking a group.
   * @ko 그룹 잠금 해제 컨텍스트 메뉴 라벨.
   */
  unlockGroup: string;

  /**
   * Label and tooltip for re-docking a pop-out window back into the main window.
   * @ko 팝아웃 창을 메인 창으로 다시 도킹하는 버튼의 라벨 및 툴팁.
   */
  redockToMainWindow: string;

  /**
   * Tooltip and label for docking an EdgeBar-origin floating panel back into its EdgeBar slot.
   * @ko 에지바에서 분리된 플로팅 패널을 원래 에지바로 다시 도킹하는 버튼의 툴팁 및 라벨.
   */
  redockToEdgeBar: string;

  /**
   * Tooltip displayed on floating window resize handles.
   * @ko 플로팅 창 크기 조절 핸들 툴팁.
   */
  floatingResizeTooltip: string;

  /**
   * EdgeBar icon context menu label for hiding the active tool window.
   * @ko EdgeBar 아이콘 컨텍스트 메뉴의 도구 창 숨기기 라벨.
   */
  edgeHide: string;

  /**
   * EdgeBar icon context menu submenu label for moving a tool window to another edge slot.
   * @ko EdgeBar 아이콘 컨텍스트 메뉴의 슬롯 이동 서브메뉴 라벨.
   */
  edgeMoveTo: string;

  /**
   * EdgeBar icon context menu label for toggling tool window name labels on rails.
   * @ko EdgeBar 아이콘 레일에 도구 창 이름 표시 여부를 토글하는 메뉴 라벨.
   */
  edgeShowToolWindowNames: string;

  /**
   * EdgeBar slot label for `'left-top'`.
   * @ko `'left-top'` 에지바 슬롯 표시 이름.
   */
  edgeSlotLeftTop: string;

  /**
   * EdgeBar slot label for `'left-bottom'`.
   * @ko `'left-bottom'` 에지바 슬롯 표시 이름.
   */
  edgeSlotLeftBottom: string;

  /**
   * EdgeBar slot label for `'bottom-left'`.
   * @ko `'bottom-left'` 에지바 슬롯 표시 이름.
   */
  edgeSlotBottomLeft: string;

  /**
   * EdgeBar slot label for `'bottom-right'`.
   * @ko `'bottom-right'` 에지바 슬롯 표시 이름.
   */
  edgeSlotBottomRight: string;

  /**
   * EdgeBar slot label for `'right-bottom'`.
   * @ko `'right-bottom'` 에지바 슬롯 표시 이름.
   */
  edgeSlotRightBottom: string;

  /**
   * EdgeBar slot label for `'right-top'`.
   * @ko `'right-top'` 에지바 슬롯 표시 이름.
   */
  edgeSlotRightTop: string;
}

/**
 * Options passed to `controller.startExternalDrag(pointerEvent, options)` to initiate a drag-to-dock session from an external DOM element (e.g. widget palette or file tree).
 * @ko 외부 DOM 요소(위젯 팔레트·파일 트리 등)에서 `controller.startExternalDrag(pointerEvent, options)`로 그리드 도킹 드래그를 시작할 때 전달하는 옵션입니다.
 */
export interface RedDokiaExternalDragOptions {
  /**
   * View ID to dock on drop (existing registered view ID, or a new dynamic view ID when `templateId` is provided).
   * @ko 드롭 시 도킹할 뷰 ID (기존 등록 뷰 ID 또는 `templateId`와 함께 생성할 동적 뷰 ID).
   */
  viewId: string;

  /**
   * Optional registered template view ID used to spawn a parameterized dynamic view on drop.
   * @ko 드롭 시 동적 파라미터 뷰를 생성할 기준 템플릿 뷰 ID.
   */
  templateId?: string;

  /**
   * Optional display title shown on the drag ghost and the created tab.
   * @ko 드래그 고스트 및 생성될 탭에 표시할 제목.
   */
  title?: string;

  /**
   * Optional icon assigned to the created tab.
   * @ko 생성될 탭에 지정할 선택적 아이콘.
   */
  icon?: RedDokiaIconValue;

  /**
   * Optional custom parameters injected into the spawned view component.
   * @ko 동적 생성될 뷰 컴포넌트에 전달할 사용자 정의 파라미터 객체.
   */
  params?: Record<string, any>;
}

/**
 * Imperative workbench controller exposed via `onReady`, view render props, and customization callbacks.
 * Provides programmatic control over views, tab states, splits, floating/pop-out windows, themes, locales, and layout snapshots.
 * @ko `onReady` 및 각 렌더 콜백으로 전달되는 워크벤치 명령형 컨트롤러 인터페이스입니다. 뷰 열기/닫기, 탭 상태 제어, 분할·도킹, 플로팅·팝아웃 창, 테마·다국어, JSON 직렬화 등을 프로그래밍 방식으로 제어합니다.
 */
export interface RedDokiaController {
  /**
   * Opens an existing registered view or spawns a dynamic view in the target group (activates it if already open).
   * @ko 등록된 뷰를 열거나 대상 그룹에 동적 뷰를 생성하여 활성화합니다 (이미 열려 있는 경우 해당 탭으로 포커스 이동).
   *
   * @param viewId - View ID to open or spawn
   * @ko @param viewId - 열거나 동적 생성할 뷰 ID
   * @param targetGroupOrOptions - Optional target group ID / zone alias or `RedDokiaOpenViewOptions` object
   * @ko @param targetGroupOrOptions - 선택적 대상 그룹 ID(또는 Zone 별칭) 또는 `RedDokiaOpenViewOptions` 설정 객체
   */
  openView: (
    viewId: string,
    targetGroupOrOptions?: string | RedDokiaOpenViewOptions
  ) => void;

  /**
   * Patches mutable runtime metadata (`title`, `badge`, `dirty`, `params`, constraints, etc.) of a view.
   * @ko 특정 뷰의 런타임 메타데이터(`title`, `badge`, `dirty`, `params`, 크기 제약 등)를 부분 갱신합니다.
   *
   * @param viewId - Target view ID to update
   * @ko @param viewId - 메타데이터를 갱신할 대상 뷰 ID
   * @param patch - Partial metadata fields to merge
   * @ko @param patch - 병합할 부분 메타데이터 패치 객체
   */
  updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) => void;

  /**
   * Dynamically registers a new `RedDokiaViewSchema` at runtime and optionally opens it immediately.
   * @ko 런타임에 새로운 `RedDokiaViewSchema`를 동적 등록하고 선택적으로 즉시 탭으로 엽니다.
   *
   * @param schema - View schema definition to register
   * @ko @param schema - 등록할 `RedDokiaViewSchema` 뷰 명세 객체
   * @param options - Optional `{ open, targetGroupId }` flags to open the view immediately upon registration
   * @ko @param options - 등록 즉시 탭으로 열지 여부(`open`) 및 대상 그룹 ID(`targetGroupId`) 옵션
   */
  registerView: <TParams = Record<string, any>>(
    schema: RedDokiaViewSchema<TParams>,
    options?: { open?: boolean; targetGroupId?: string }
  ) => void;

  /**
   * Toggles the pinned state of a tab within its host group.
   * @ko 호스트 그룹 내에서 지정한 탭의 고정(Pin) 상태를 토글합니다.
   *
   * @param viewId - Target view ID to pin or unpin
   * @ko @param viewId - 고정 상태를 토글할 대상 뷰 ID
   */
  togglePinView: (viewId: string) => void;

  /**
   * Closes a view tab (respecting `onBeforeCloseView` guards if configured).
   * @ko 지정한 뷰 탭을 닫습니다 (`onBeforeCloseView` 가드가 설정된 경우 승인 여부를 따름).
   *
   * @param viewId - Target view ID to close
   * @ko @param viewId - 닫을 대상 뷰 ID
   */
  closeView: (viewId: string) => void;

  /**
   * Closes all closable unpinned tabs in `groupId` except `keepViewId`.
   * @ko 지정한 그룹에서 `keepViewId`와 고정된 탭을 제외한 나머지 닫기 가능한 모든 탭을 닫습니다.
   *
   * @param groupId - Target group ID (or zone alias)
   * @ko @param groupId - 대상 그룹 ID (또는 Zone 별칭)
   * @param keepViewId - View ID to keep open
   * @ko @param keepViewId - 닫지 않고 유지할 기준 뷰 ID
   */
  closeOtherViews: (groupId: string, keepViewId: string) => void;

  /**
   * Closes all closable unpinned tabs positioned to the right of `pivotViewId` in `groupId`.
   * @ko 지정한 그룹에서 `pivotViewId` 우측에 위치한 닫기 가능한 탭들을 모두 닫습니다.
   *
   * @param groupId - Target group ID (or zone alias)
   * @ko @param groupId - 대상 그룹 ID (또는 Zone 별칭)
   * @param pivotViewId - Reference tab view ID whose right-hand neighbors will be closed
   * @ko @param pivotViewId - 우측 탭들을 닫을 기준 탭의 뷰 ID
   */
  closeViewsToRight: (groupId: string, pivotViewId: string) => void;

  /**
   * Closes all closable tabs in `groupId` (defaults to the active group) that are not marked `dirty`.
   * @ko 지정한 그룹(생략 시 활성 그룹)에서 미저장(`dirty`) 상태가 아닌 저장 완료된 탭들을 모두 닫습니다.
   *
   * @param groupId - Optional target group ID (defaults to active group)
   * @ko @param groupId - 선택적 대상 그룹 ID (생략 시 현재 활성 그룹)
   */
  closeSavedViews: (groupId?: string) => void;

  /**
   * Closes all closable unpinned tabs in `groupId` (defaults to the active group).
   * @ko 지정한 그룹(생략 시 활성 그룹) 내의 닫기 가능한 모든 탭을 닫습니다.
   *
   * @param groupId - Optional target group ID (defaults to active group)
   * @ko @param groupId - 선택적 대상 그룹 ID (생략 시 현재 활성 그룹)
   */
  closeAllViews: (groupId?: string) => void;

  /**
   * Splits `groupId` (defaults to the active group when omitted) along `direction` (`'horizontal'` = right, `'vertical'` = down), moving its active tab (or `newViewId`) when splittable.
   * @ko 지정한 그룹(생략 시 활성 그룹)을 가로(`'horizontal'`) 또는 세로(`'vertical'`) 방향으로 분할합니다.
   *
   * @param groupId - Target group ID to split (or `undefined` for active group)
   * @ko @param groupId - 분할할 대상 그룹 ID (`undefined`인 경우 현재 활성 그룹)
   * @param direction - Split orientation (`'horizontal'` for side-by-side, `'vertical'` for top-bottom)
   * @ko @param direction - 분할 방향 (`'horizontal'`: 좌우 분할, `'vertical'`: 상하 분할)
   * @param newViewId - Optional view ID to place in the newly created split group
   * @ko @param newViewId - 새로 분할된 그룹으로 이동할 선택적 뷰 ID
   */
  splitGroup: (
    groupId: string | undefined,
    direction: RedDokiaLayoutOrientation,
    newViewId?: string
  ) => void;

  /**
   * Moves and docks `viewId` into `targetGroupId` at the specified directional `zone`.
   * @ko 특정 뷰를 대상 그룹(`targetGroupId`)의 지정된 도킹 영역(`zone`)으로 이동·분할 도킹합니다.
   *
   * @param viewId - View ID to move and dock
   * @ko @param viewId - 이동하여 도킹할 뷰 ID
   * @param targetGroupId - Destination group ID (or zone alias)
   * @ko @param targetGroupId - 도킹할 대상 그룹 ID (또는 Zone 별칭)
   * @param zone - 5-way docking zone (`'center' | 'left' | 'right' | 'top' | 'bottom'`)
   * @ko @param zone - 5방향 도킹 영역 (`'center' | 'left' | 'right' | 'top' | 'bottom'`)
   */
  dockViewToGroup: (viewId: string, targetGroupId: string, zone: RedDokiaDockZone) => void;

  /**
   * Detaches a single view tab into a Zero-Unmount floating window at optional `rect` coordinates.
   * @ko 단일 뷰 탭을 그리드에서 분리하여 지정 좌표(`rect`)의 Zero-Unmount 플로팅 창으로 띄웁니다.
   *
   * @param viewId - View ID to detach into a floating window
   * @ko @param viewId - 플로팅 창으로 분리할 대상 뷰 ID
   * @param rect - Optional initial position and size (`{ top, left, width, height }`)
   * @ko @param rect - 선택적 초기 플로팅 창 위치 및 크기 (`{ top, left, width, height }`)
   */
  floatView: (viewId: string, rect?: Partial<RedDokiaRect>) => void;

  /**
   * Detaches all tabs of a docked `groupId` (defaults to the active group) together into a multi-tab Zero-Unmount floating window.
   * @ko 지정한 도킹 그룹(생략 시 활성 그룹)의 모든 탭을 하나의 다중 탭 Zero-Unmount 플로팅 창으로 분리합니다.
   *
   * @param groupId - Optional group ID to float (defaults to active group)
   * @ko @param groupId - 플로팅할 대상 그룹 ID (생략 시 현재 활성 그룹)
   * @param rect - Optional initial position and size (`{ top, left, width, height }`)
   * @ko @param rect - 선택적 초기 플로팅 창 위치 및 크기 (`{ top, left, width, height }`)
   */
  floatGroup: (groupId?: string, rect?: Partial<RedDokiaRect>) => void;

  /**
   * Re-docks all views of a floating window back into `targetGroupId` or an appropriate grid group.
   * @ko 플로팅 창의 모든 탭을 지정한 대상 그룹(`targetGroupId`) 또는 적절한 그리드 그룹으로 재도킹합니다.
   *
   * @param floatingGroupId - Floating group ID (or a view ID inside the floating group)
   * @ko @param floatingGroupId - 재도킹할 플로팅 그룹 ID (또는 해당 플로팅 창 내부의 뷰 ID)
   * @param targetGroupId - Optional destination grid group ID
   * @ko @param targetGroupId - 복귀할 선택적 대상 그리드 그룹 ID
   */
  redockFloatingGroup: (floatingGroupId: string, targetGroupId?: string) => void;

  /**
   * Detaches a view into a native OS browser pop-out window via `window.open`.
   * @ko 특정 뷰를 별도 OS 네이티브 브라우저 팝아웃 창(`window.open`)으로 분리합니다.
   *
   * @param viewId - View ID to open in a native OS pop-out window
   * @ko @param viewId - OS 팝아웃 창으로 분리할 대상 뷰 ID
   * @param rect - Optional initial window dimensions (`{ width, height }`)
   * @ko @param rect - 선택적 팝아웃 창 초기 크기 (`{ width, height }`)
   */
  popoutView: (viewId: string, rect?: Partial<RedDokiaRect>) => void;

  /**
   * Detaches an entire group's tabs (defaults to the active group) into a multi-tab native OS browser pop-out window.
   * @ko 그룹(생략 시 활성 그룹) 전체의 모든 탭을 다중 탭 OS 네이티브 브라우저 팝아웃 창으로 분리합니다.
   *
   * @param groupId - Optional group ID to pop out (defaults to active group)
   * @ko @param groupId - 팝아웃할 대상 그룹 ID (생략 시 현재 활성 그룹)
   * @param rect - Optional initial window dimensions (`{ width, height }`)
   * @ko @param rect - 선택적 팝아웃 창 초기 크기 (`{ width, height }`)
   */
  popoutGroup: (groupId?: string, rect?: Partial<RedDokiaRect>) => void;

  /**
   * Returns all view IDs currently hosted inside open native pop-out windows.
   * @ko 현재 별도 OS 브라우저 팝아웃 창에 분리되어 열려 있는 모든 뷰 ID 목록을 반환합니다.
   *
   * @returns Array of view IDs currently in pop-out windows
   * @ko @returns 현재 팝아웃 창에 열려 있는 뷰 ID 배열
   */
  getPopoutViewIds: () => string[];

  /**
   * Re-docks a single view from a native pop-out window back into the main workbench grid.
   * @ko 팝아웃 창 내의 특정 뷰 하나를 메인 워크벤치 그리드로 다시 도킹합니다.
   *
   * @param viewId - Popped-out view ID to recall into the main window
   * @ko @param viewId - 메인 창으로 복귀시킬 팝아웃 뷰 ID
   * @param targetGroupId - Optional destination grid group ID
   * @ko @param targetGroupId - 복귀할 선택적 대상 그리드 그룹 ID
   */
  redockPopoutView: (viewId: string, targetGroupId?: string) => void;

  /**
   * Re-docks all views of a native pop-out window back into the main workbench grid.
   * Accepts either a pop-out window ID or any view ID hosted inside that pop-out window.
   * @ko 팝아웃 창 전체의 모든 탭을 메인 워크벤치 그리드로 다시 도킹합니다. 팝아웃 창 ID 또는 해당 창에 포함된 뷰 ID를 전달할 수 있습니다.
   *
   * @param popoutIdOrViewId - Pop-out window ID or any view ID hosted in that pop-out window
   * @ko @param popoutIdOrViewId - 복귀시킬 팝아웃 창 ID 또는 해당 창에 속한 뷰 ID
   * @param targetGroupId - Optional destination grid group ID
   * @ko @param targetGroupId - 복귀할 선택적 대상 그리드 그룹 ID
   */
  redockPopoutGroup: (popoutIdOrViewId: string, targetGroupId?: string) => void;

  /**
   * Updates per-group chromeless header visibility (`showHeader`) or drop/close lock (`locked`) flags.
   * @ko 특정 그룹의 헤더 표시 여부(`showHeader`) 또는 잠금 상태(`locked`) 옵션을 변경합니다.
   *
   * @param groupId - Target group ID (or zone alias)
   * @ko @param groupId - 옵션을 변경할 대상 그룹 ID (또는 Zone 별칭)
   * @param options - Partial `{ showHeader, locked }` flags to update
   * @ko @param options - 변경할 `{ showHeader, locked }` 옵션 객체
   */
  setGroupOptions: (
    groupId: string,
    options: { showHeader?: boolean; locked?: boolean }
  ) => void;

  /**
   * Toggles the collapsed/expanded state of a docked group.
   * @ko 지정한 도킹 그룹의 접힘/펼침 상태를 토글합니다.
   *
   * @param groupId - Target group ID (or zone alias)
   * @ko @param groupId - 접힘/펼침을 토글할 대상 그룹 ID (또는 Zone 별칭)
   */
  toggleCollapseGroup: (groupId: string) => void;

  /**
   * Toggles visibility of the tool panel bound to the specified peripheral `RedDokiaEdgeSlot`.
   * @ko 지정한 외곽 `RedDokiaEdgeSlot` 패널의 열림/닫힘 상태를 토글합니다.
   *
   * @param slot - Target 6-slot EdgeBar identifier (`'left-top'`, `'left-bottom'`, `'right-top'`, `'right-bottom'`, `'bottom-left'`, `'bottom-right'`)
   * @ko @param slot - 토글할 외곽 6-슬롯 식별자 (`'left-top'`, `'left-bottom'`, `'right-top'`, `'right-bottom'`, `'bottom-left'`, `'bottom-right'`)
   */
  toggleEdgeSlot: (slot: RedDokiaEdgeSlot) => void;

  /**
   * Toggles collapse/expand of the specified peripheral edge bar (`'left'`, `'right'`, or `'bottom'`).
   * @ko 지정한 외곽 엣지 바(`'left'`, `'right'`, `'bottom'`)의 접힘/펼침 상태를 토글합니다.
   *
   * @param edge - Peripheral edge side (`'left' | 'right' | 'bottom'`)
   * @ko @param edge - 토글할 외곽 방향 (`'left' | 'right' | 'bottom'`)
   */
  toggleEdgeBar: (edge: 'left' | 'right' | 'bottom') => void;

  /**
   * Moves a tool window view to one of the 6 peripheral EdgeBar slots (`'left-top'`, `'left-bottom'`, `'bottom-left'`, `'bottom-right'`, `'right-bottom'`, `'right-top'`).
   * @ko 도구 창 뷰를 6개 외곽 EdgeBar 슬롯 중 지정한 슬롯으로 이동합니다.
   *
   * @param viewId - View ID to relocate
   * @ko @param viewId - 이동할 대상 뷰 ID
   * @param slot - Destination `RedDokiaEdgeSlot`
   * @ko @param slot - 이동할 목표 `RedDokiaEdgeSlot` 슬롯
   */
  moveViewToEdgeSlot: (viewId: string, slot: RedDokiaEdgeSlot) => void;

  /**
   * Shows or hides tool window name labels on the peripheral EdgeBar icon rails.
   * @ko 외곽 EdgeBar 아이콘 레일에 도구 창 이름 라벨을 표시하거나 숨깁니다.
   *
   * @param visible - `true` to show text labels alongside rail icons, `false` for icon-only rails
   * @ko @param visible - 레일 아이콘 옆에 이름 라벨을 표시하려면 `true`, 아이콘만 표시하려면 `false`
   */
  setEdgeBarLabelsVisible: (visible: boolean) => void;

  /**
   * Toggles Zen Mode maximization on `groupId` (defaults to the currently active group).
   * @ko 지정한 그룹(생략 시 현재 활성 그룹)의 전체 최대화(Zen Mode) 및 복원을 토글합니다.
   *
   * @param groupId - Optional group ID to maximize or restore (defaults to active group)
   * @ko @param groupId - 최대화/복원할 선택적 그룹 ID (생략 시 현재 활성 그룹)
   */
  toggleMaximizeGroup: (groupId?: string) => void;

  /**
   * Resets the workbench layout back to `layout` and clears persisted snapshot overrides.
   * @ko 워크벤치 레이아웃을 초기 `layout` 상태로 복원합니다.
   */
  resetLayout: () => void;

  /**
   * Switches the active workbench theme (`'dark'`, `'light'`, or any custom theme ID registered in `themes`).
   * @ko 지정한 테마 ID(`'dark'`, `'light'`, 또는 `themes`에 등록된 커스텀 테마 ID)로 워크벤치 활성 테마를 변경합니다.
   *
   * @param themeId - Target theme ID (`'dark'`, `'light'`, or custom theme key)
   * @ko @param themeId - 적용할 테마 ID (`'dark'`, `'light'`, 또는 커스텀 테마 키)
   */
  setTheme: (themeId: RedDokiaThemeId) => void;

  /**
   * Returns the currently active workbench theme ID (`'dark'`, `'light'`, or a custom theme ID).
   * @ko 현재 적용된 워크벤치 활성 테마 ID(`'dark'`, `'light'`, 또는 커스텀 테마 ID)를 반환합니다.
   *
   * @returns Active theme identifier
   * @ko @returns 현재 활성 테마 ID
   */
  getTheme: () => RedDokiaThemeId;

  /**
   * Changes the active UI locale (`'en'`, `'ko'`, `'ja'`, or any custom locale code registered in `localeStrings`) at runtime.
   * @ko 워크벤치 UI 표시 언어(`'en'`, `'ko'`, `'ja'` 또는 `localeStrings`에 등록된 커스텀 로케일 코드)를 런타임에 변경합니다.
   *
   * @param locale - Target locale code (e.g. `'en'`, `'ko'`, `'ja'`, `'fr'`)
   * @ko @param locale - 적용할 로케일 코드 (예: `'en'`, `'ko'`, `'ja'`, `'fr'`)
   */
  setLocale: (locale: RedDokiaLocale) => void;

  /**
   * Returns the currently active UI locale code.
   * @ko 현재 적용된 워크벤치 UI 언어 로케일 코드를 반환합니다.
   *
   * @returns Active locale code
   * @ko @returns 현재 활성 로케일 코드
   */
  getLocale: () => RedDokiaLocale;

  /**
   * Switches the active panel corner shape preset (`'rounded'` or `'sharp'`).
   * @ko 패널 모서리 형태 프리셋(`'rounded'` 또는 `'sharp'`)을 즉시 전환합니다.
   *
   * @param shape - Target panel shape preset (`'rounded'` or `'sharp'`)
   * @ko @param shape - 적용할 패널 형태 프리셋 (`'rounded'` 또는 `'sharp'`)
   */
  setPanelShape: (shape: RedDokiaPanelShape) => void;

  /**
   * Returns the currently active panel corner shape preset (`'rounded'` or `'sharp'`).
   * @ko 현재 적용된 패널 모서리 형태 프리셋(`'rounded'` 또는 `'sharp'`)을 반환합니다.
   *
   * @returns Active panel shape preset
   * @ko @returns 현재 활성 패널 형태 프리셋
   */
  getPanelShape: () => RedDokiaPanelShape;

  /**
   * Serializes the current layout state into a versioned JSON snapshot string.
   * @ko 현재 워크벤치 레이아웃 상태를 버전 정보가 포함된 JSON 스냅샷 문자열로 직렬화하여 반환합니다.
   *
   * @returns Serialized JSON layout snapshot string
   * @ko @returns 직렬화된 JSON 레이아웃 스냅샷 문자열
   */
  exportLayoutJson: () => string;

  /**
   * Restores the workbench layout from a serialized JSON snapshot string; returns `true` if valid and applied.
   * @ko 직렬화된 JSON 스냅샷 문자열로부터 레이아웃을 복원하며, 성공 여부를 `boolean`으로 반환합니다.
   *
   * @param json - Serialized JSON snapshot string produced by `exportLayoutJson()`
   * @ko @param json - `exportLayoutJson()`으로 생성된 JSON 스냅샷 문자열
   * @returns `true` if the snapshot was valid and applied, `false` otherwise
   * @ko @returns 스냅샷이 유효하여 정상 복원되었으면 `true`, 아니면 `false`
   */
  importLayoutJson: (json: string) => boolean;

  /**
   * Returns a read-only snapshot of the current `RedDokiaLayoutState`.
   * @ko 현재 워크벤치의 `RedDokiaLayoutState` 상태 객체를 반환합니다.
   *
   * @returns Current `RedDokiaLayoutState`
   * @ko @returns 현재 `RedDokiaLayoutState` 상태 객체
   */
  getLayoutState: () => RedDokiaLayoutState;

  /**
   * Toggles the drop/close lock flag on `groupId` (defaults to the active group).
   * @ko 지정한 그룹(생략 시 활성 그룹)의 잠금(`locked`) 상태를 토글합니다.
   *
   * @param groupId - Optional group ID to lock or unlock (defaults to active group)
   * @ko @param groupId - 잠금 상태를 토글할 선택적 그룹 ID (생략 시 현재 활성 그룹)
   */
  toggleLockGroup: (groupId?: string) => void;

  /**
   * Re-docks a single view from a floating window back into the main grid.
   * @ko 플로팅 창 내의 특정 뷰 하나를 메인 그리드로 다시 도킹합니다.
   *
   * @param viewId - Floating view ID to re-dock
   * @ko @param viewId - 그리드로 다시 도킹할 플로팅 뷰 ID
   * @param targetGroupId - Optional destination grid group ID
   * @ko @param targetGroupId - 복귀할 선택적 대상 그리드 그룹 ID
   */
  redockFloatingView: (viewId: string, targetGroupId?: string) => void;

  /**
   * Switches the active workbench layout to the given declarative `layout` schema.
   * @ko 현재 워크벤치 레이아웃을 지정한 `layout` 스키마로 즉시 전환합니다.
   *
   * @param layout - New declarative `RedDokiaLayoutSchema` to apply
   * @ko @param layout - 새로 적용할 선언형 `RedDokiaLayoutSchema` 레이아웃 스키마
   */
  setLayout: (layout: RedDokiaLayoutSchema) => void;

  /**
   * Starts a PointerEvent drag-and-dock session from an external host DOM element (such as a widget palette or file list) using the native 5-zone dock overlay and hit-tester.
   * @ko 외부 호스트 DOM 요소(위젯 팔레트·파일 목록 등)에서 `PointerEvent`로 RedDokia 5방향 도킹 드래그 세션을 직접 시작합니다.
   *
   * @param event - Pointer or mouse event coordinates (`{ clientX, clientY, button?, altKey? }`)
   * @ko @param event - 포인터 또는 마우스 이벤트 좌표 객체 (`{ clientX, clientY, button?, altKey? }`)
   * @param options - External drag view descriptor (`viewId`, `templateId`, `title`, `params`, etc.)
   * @ko @param options - 드래그하여 도킹할 외부 뷰 옵션 (`viewId`, `templateId`, `title`, `params` 등)
   *
   * @example
   * ```ts
   * chip.addEventListener('pointerdown', (e) => {
   *   controller.startExternalDrag(e, {
   *     viewId: 'widget-1',
   *     templateId: 'widget-template',
   *     title: 'Metrics Widget',
   *     params: { metric: 'fps' },
   *   });
   * });
   * ```
   */
  startExternalDrag: (
    event: {
      clientX: number;
      clientY: number;
      button?: number;
      altKey?: boolean;
    },
    options: RedDokiaExternalDragOptions
  ) => void;
}

/**
 * Props injected into every view component (`viewSchema.component`).
 * @ko 각 뷰 컴포넌트(`viewSchema.component`)가 렌더링될 때 주입받는 컨텍스트 Props입니다.
 */
export interface RedDokiaViewRenderProps<TParams = Record<string, any>> {
  /**
   * Unique ID of the rendered view instance.
   * @ko 현재 렌더링되는 뷰 인스턴스의 고유 ID.
   */
  viewId: string;

  /**
   * Resolved `RedDokiaViewSchema` metadata merged with any runtime patches.
   * @ko 런타임 메타데이터 패치가 병합된 최종 `RedDokiaViewSchema` 명세 객체.
   */
  viewSchema?: RedDokiaViewSchema<TParams>;

  /**
   * Custom typed parameters associated with this view instance.
   * @ko 이 뷰 인스턴스에 전달된 사용자 정의 파라미터 객체.
   */
  params?: TParams;

  /**
   * ID of the group currently hosting this view, or `null` if detached.
   * @ko 현재 이 뷰가 속해 있는 호스트 그룹 ID (분리된 경우 `null`).
   */
  groupId: string | null;

  /**
   * Whether this view is currently the active visible tab in its host group.
   * @ko 호스트 그룹 내에서 현재 활성 선택되어 화면에 보이는 탭인지 여부.
   */
  active: boolean;

  /**
   * Whether this view is currently visible in a docked, floating, or pop-out host.
   * @ko 현재 이 뷰가 도킹, 플로팅 또는 팝아웃 영역에서 화면에 표시 중인지 여부.
   */
  visible?: boolean;

  /**
   * Whether this view is currently detached into an in-viewport floating window.
   * @ko 현재 이 뷰가 워크벤치 내부 플로팅 창으로 분리되어 있는지 여부.
   */
  isFloating?: boolean;

  /**
   * Whether this view is currently detached into a separate OS browser pop-out window.
   * @ko 현재 이 뷰가 별도 OS 브라우저 팝아웃 창으로 분리되어 있는지 여부.
   */
  isPopout?: boolean;

  /**
   * Current content viewport width in pixels.
   * @ko 현재 뷰 컨텐츠 영역의 가로 너비 (px).
   */
  width: number;

  /**
   * Current content viewport height in pixels.
   * @ko 현재 뷰 컨텐츠 영역의 세로 높이 (px).
   */
  height: number;

  /**
   * Current workbench layout state snapshot.
   * @ko 현재 워크벤치의 전체 레이아웃 상태 객체.
   */
  layoutState: RedDokiaLayoutState;

  /**
   * Latest solved layout geometry across all nodes, groups, views, and sashes.
   * @ko 솔버가 계산한 최신 노드·그룹·뷰·새시 지오메트리 정보.
   */
  geometry: RedDokiaSolvedGeometry;

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;
}

/**
 * Props passed to the `emptyContents` slot when the persistent contents document area has zero open tabs.
 * @ko 본문(contents) 문서 영역에 열린 탭이 하나도 없을 때 `emptyContents` 커스텀 슬롯에 전달되는 Props입니다.
 */
export interface RedDokiaEmptyContentsRenderProps {
  /**
   * Imperative workbench controller for opening new views or triggering actions from the empty state.
   * @ko 빈 화면에서 새 뷰 열기 등의 액션을 수행할 수 있는 워크벤치 컨트롤러.
   */
  controller: RedDokiaController;
}

/**
 * Props passed to the `groupActions` slot rendered on the right side of each docked group header bar.
 * @ko 각 도킹 그룹 헤더 바 우측의 `groupActions` 커스텀 액션 슬롯에 전달되는 Props입니다.
 */
export interface RedDokiaGroupActionsRenderProps {
  /**
   * Unique identifier of the docked group.
   * @ko 현재 도킹 그룹의 고유 식별자.
   */
  groupId: string;

  /**
   * ID of the currently active view tab in this group, or `null` if empty.
   * @ko 이 그룹에서 현재 활성화된 뷰 탭 ID (빈 그룹일 경우 `null`).
   */
  activeViewId: string | null;

  /**
   * Schema of the currently active view in this group, if available.
   * @ko 이 그룹에서 현재 활성화된 뷰의 `RedDokiaViewSchema` (존재하는 경우).
   */
  viewSchema?: RedDokiaViewSchema;

  /**
   * Ordered list of view IDs currently open in this group.
   * @ko 이 그룹에 현재 열려 있는 뷰 ID 목록.
   */
  views: string[];

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;

  /**
   * Current workbench layout state snapshot.
   * @ko 현재 워크벤치 전체 레이아웃 상태 스냅샷.
   */
  layoutState: RedDokiaLayoutState;
}

/**
 * Custom component or DOM mount handler accepted by `RedDokiaProps.groupActions` and `RedDokiaViewSchema.groupActions`.
 * @ko `RedDokiaProps.groupActions` 및 `RedDokiaViewSchema.groupActions`에 전달하는 그룹 헤더 우측 커스텀 액션 슬롯 타입입니다.
 */
export type RedDokiaGroupActionsSlot =
  | ((
      container: HTMLElement,
      ctx: RedDokiaGroupActionsRenderProps
    ) =>
      | void
      | (() => void)
      | RedDokiaSlotLifecycle<RedDokiaGroupActionsRenderProps>)
  | ((props: RedDokiaGroupActionsRenderProps) => any)
  | unknown;

/**
 * Controls how custom items combine with RedDokia's built-in tab context menu items.
 * - `'append'` (default): appends custom items below the built-in menu items.
 * - `'replace'`: hides the built-in items and renders only the provided items (which may selectively reuse `defaultItems`).
 * @ko 커스텀 항목을 내장 탭 컨텍스트 메뉴와 결합하는 방식입니다 (`'append'` 기본값: 뒤에 추가 / `'replace'`: 기본 메뉴를 숨기고 지정한 항목만 표시).
 */
export type RedDokiaTabContextMenuMode = 'append' | 'replace';

/**
 * Static array or dynamic resolver callback returning tab context menu items.
 * @ko 탭 우클릭 컨텍스트 메뉴 항목 배열 또는 이를 반환하는 콜백 함수 타입입니다.
 */
export type RedDokiaTabContextMenuItemsResolver =
  | RedDokiaTabContextMenuItem[]
  | ((props: RedDokiaTabContextMenuProps) => RedDokiaTabContextMenuItem[]);

/**
 * Object configuration for `tabContextMenu` specifying both merge `mode` and `items`.
 * @ko 결합 방식(`mode`)과 메뉴 항목(`items`)을 함께 지정하는 `tabContextMenu` 설정 객체입니다.
 */
export interface RedDokiaTabContextMenuConfig {
  /**
   * Merge mode (`'append'` by default, or `'replace'` to hide built-in items).
   * @ko 기본 메뉴와의 결합 모드 (`'append'` 기본값 / `'replace'` 기본 메뉴 대체).
   */
  mode?: RedDokiaTabContextMenuMode;

  /**
   * Custom menu items (static array or callback receiving `defaultItems`).
   * @ko 커스텀 메뉴 항목 (정적 배열 또는 `defaultItems`를 받는 콜백 함수).
   */
  items: RedDokiaTabContextMenuItemsResolver;
}

/**
 * Unified option type accepted by both global `<RedDokia tabContextMenu={...} />` and per-view `viewSchema.tabContextMenu`.
 * Accepts a static item array, a resolver callback (shorthand for `mode: 'append'`), or a `{ mode, items }` config object.
 * @ko 전역 `<RedDokia tabContextMenu={...} />`와 개별 `viewSchema.tabContextMenu`에서 동일하게 사용하는 통합 탭 컨텍스트 메뉴 옵션 타입입니다.
 */
export type RedDokiaTabContextMenuOption =
  | RedDokiaTabContextMenuItemsResolver
  | RedDokiaTabContextMenuConfig;

/**
 * Custom menu item rendered in the right-click tab context menu via `tabContextMenu`.
 * @ko `tabContextMenu` 설정을 통해 탭 우클릭 컨텍스트 메뉴에 표시할 항목 인터페이스입니다.
 */
export interface RedDokiaTabContextMenuItem {
  /**
   * Unique identifier of the context menu item.
   * @ko 컨텍스트 메뉴 항목의 고유 식별자.
   */
  id: string;

  /**
   * Display label of the menu action.
   * @ko 메뉴에 표시될 항목 텍스트.
   */
  label: string;

  /**
   * Optional shortcut hint rendered on the right side of the menu item.
   * @ko 메뉴 항목 우측에 표시할 선택적 단축키 힌트 문자열.
   */
  shortcut?: string;

  /**
   * Optional leading icon for the menu item.
   * @ko 항목 좌측에 표시할 선택적 아이콘.
   */
  icon?: RedDokiaIconValue;

  /**
   * Styles the menu item in destructive/danger red when `true`.
   * @ko `true`일 경우 위험/삭제 동작을 나타내는 붉은 강조 스타일을 적용합니다.
   */
  danger?: boolean;

  /**
   * Disables the menu item and prevents clicking when `true`.
   * @ko `true`일 경우 메뉴 항목을 비활성화하고 클릭을 차단합니다.
   */
  disabled?: boolean;

  /**
   * Renders a horizontal separator line immediately above this item when `true`.
   * @ko `true`일 경우 이 항목 바로 위에 구분선(divider)을 표시합니다.
   */
  dividerBefore?: boolean;

  /**
   * Callback executed when the user clicks this menu item.
   * @ko 메뉴 항목 클릭 시 실행할 콜백 함수.
   */
  action: () => void;
}

/**
 * Context passed to a `tabContextMenu` resolver callback when building right-click actions for a tab.
 * @ko 탭 우클릭 시 `tabContextMenu` 콜백에 전달되는 대상 탭 및 그룹 컨텍스트 정보입니다.
 */
export interface RedDokiaTabContextMenuProps {
  /**
   * ID of the right-clicked tab view.
   * @ko 우클릭이 발생한 탭의 뷰 ID.
   */
  viewId: string;

  /**
   * Resolved specification of the right-clicked view.
   * @ko 우클릭된 뷰의 `RedDokiaViewSchema` 명세 정보.
   */
  viewSchema?: RedDokiaViewSchema;

  /**
   * ID of the group owning the right-clicked tab.
   * @ko 해당 탭이 속한 그룹의 ID.
   */
  groupId: string;

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;

  /**
   * Built-in RedDokia context menu items for this tab; useful when filtering or composing items in `'replace'` mode.
   * @ko 해당 탭에 대해 생성된 RedDokia 기본 컨텍스트 메뉴 항목 배열입니다 (`'replace'` 모드에서 원하는 기본 항목만 선별·조합할 때 활용할 수 있습니다).
   */
  defaultItems: RedDokiaTabContextMenuItem[];
}

/**
 * Built-in (`'dark'`, `'light'`) or custom theme identifier registered via `themes`.
 * @ko 내장 테마(`'dark'`, `'light'`) 또는 `themes`에 등록된 커스텀 테마 식별자입니다.
 */
export type RedDokiaThemeId = 'dark' | 'light' | (string & {});

/**
 * Panel corner shape preset for docked groups, tabs, and floating windows.
 * - `'rounded'` (default): Soft rounded island cards (`--rd-island-radius: 10px`, subtle group shadow).
 * - `'sharp'`: Crisp square IDE-style corners (`border-radius: 0px`, flat group borders).
 * @ko 도킹 그룹·탭·플로팅 창의 모서리 형태 프리셋입니다. `'rounded'`(기본값, 둥근 아일랜드 카드) 또는 `'sharp'`(직각 IDE 스타일)을 지원합니다.
 */
export type RedDokiaPanelShape = 'rounded' | 'sharp';

/**
 * Props accepted by the top-level `<RedDokia />` component.
 * @ko 최상위 `<RedDokia />` 올인원 워크벤치 컴포넌트에 전달하는 Props 인터페이스입니다.
 */
export interface RedDokiaProps {
  /**
   * Collection of view specifications available in the workbench.
   * @ko 워크벤치에 등록할 뷰 명세 목록 배열.
   */
  views: RedDokiaViewSchema[];

  /**
   * Declarative layout schema used on initial mount and when `resetLayout()` is invoked.
   * @ko 최초 마운트 시점 및 `resetLayout()` 초기화 시 기준이 되는 레이아웃 스키마.
   */
  layout?: RedDokiaLayoutSchema;

  /**
   * Optional CSS class name appended to `.reddokia-root`.
   * @ko 루트 `.reddokia-root` 컨테이너에 추가할 선택적 CSS 클래스 이름.
   */
  className?: string;

  /**
   * Optional inline style object applied to `.reddokia-root`.
   * @ko 루트 `.reddokia-root` 컨테이너에 적용할 선택적 인라인 스타일 객체.
   */
  style?: RedDokiaStyle;

  /**
   * Invoked once the workbench mounts with the imperative {@link RedDokiaController} handle.
   * @ko 워크벤치 마운트 완료 시 명령형 {@link RedDokiaController} 인스턴스를 전달하는 콜백.
   *
   * @param controller - Mounted workbench controller instance
   * @ko @param controller - 마운트된 워크벤치 컨트롤러 인스턴스
   */
  onReady?: (controller: RedDokiaController) => void;

  /**
   * Global right-click tab context menu configuration applied to all tabs unless overridden by `viewSchema.tabContextMenu`.
   * Accepts a static item array, a resolver callback (`mode: 'append'`), or `{ mode: 'append' | 'replace', items }`.
   * @ko 모든 탭에 기본 적용되는 전역 탭 우클릭 컨텍스트 메뉴 설정입니다 (`viewSchema.tabContextMenu`가 정의된 뷰에서는 개별 설정이 우선 적용됩니다).
   */
  tabContextMenu?: RedDokiaTabContextMenuOption;

  /**
   * Global custom component or DOM mount handler rendered on the right side of each docked group header bar unless overridden by `viewSchema.groupActions`.
   * @ko 모든 도킹 그룹 헤더 바 우측에 기본 적용되는 전역 커스텀 액션 슬롯입니다 (`viewSchema.groupActions`가 정의된 활성 뷰에서는 개별 설정이 우선 적용됩니다).
   */
  groupActions?: RedDokiaGroupActionsSlot;

  /**
   * Synchronous or asynchronous guard invoked before a view closes; return `false` (or `Promise<false>`) to cancel closing.
   * @ko 탭이 닫히기 직전 호출되는 동기/비동기 가드 콜백 (`false` 또는 `Promise<false>` 반환 시 닫기 취소).
   *
   * @param viewId - View ID being closed
   * @ko @param viewId - 닫기를 요청받은 대상 뷰 ID
   * @param viewSchema - Current resolved view schema
   * @ko @param viewSchema - 대상 뷰의 현재 `RedDokiaViewSchema` 명세
   * @returns `true` to allow closing, or `false` (or `Promise<false>`) to cancel
   * @ko @returns 닫기를 허용하면 `true`, 취소하려면 `false` (또는 `Promise<false>`)
   */
  onBeforeCloseView?: (
    viewId: string,
    viewSchema?: RedDokiaViewSchema
  ) => boolean | void | Promise<boolean>;

  /**
   * Common design-token overrides applied across all themes as shared defaults (overridden by per-theme entries in `themes`).
   * @ko 모든 테마에 공통 기본값으로 적용되는 브랜드 디자인 토큰 오버라이드 객체입니다 (`themes`에 지정된 개별 테마 전용 토큰이 더 우선합니다).
   */
  themeTokens?: Partial<RedDokiaTheme>;

  /**
   * Named custom theme registry (`{ ocean: { base: 'dark', ... }, warmPaper: { base: 'light', ... } }`).
   * Also supports partial per-theme overrides for built-in `'dark'` and `'light'`.
   * @ko 이름 있는 커스텀 테마 레지스트리입니다 (`themes[themeId]`는 `themeTokens`보다 우선 적용되며, 내장 `'dark'`·`'light'` 키의 개별 부분 오버라이드도 허용합니다).
   */
  themes?: Record<string, RedDokiaCustomThemeDefinition>;

  /**
   * Initial theme ID (`'dark'`, `'light'`, or a custom key registered in `themes`; `'dark'` by default).
   * @ko 초기 적용할 테마 ID (`'dark'`, `'light'` 또는 `themes`에 등록된 커스텀 키, 기본값 `'dark'`).
   */
  theme?: RedDokiaThemeId;

  /**
   * Panel corner shape preset (`'rounded'` by default, or `'sharp'` for crisp 0px square corners).
   * @ko 패널 모서리 형태 프리셋 (`'rounded'` 기본값 또는 직각 모서리 `'sharp'`).
   */
  panelShape?: RedDokiaPanelShape;

  /**
   * `localStorage` key used to automatically persist and restore layout snapshots across reloads.
   * @ko 새로고침 간 레이아웃 스냅샷을 자동 저장·복원할 `localStorage` 키 이름.
   */
  storageKey?: string;

  /**
   * Fired whenever the workbench layout state changes.
   * @ko 워크벤치 레이아웃 상태가 변경될 때마다 호출되는 콜백.
   *
   * @param state - Updated `RedDokiaLayoutState` snapshot
   * @ko @param state - 갱신된 `RedDokiaLayoutState` 레이아웃 상태
   */
  onLayoutChange?: (state: RedDokiaLayoutState) => void;

  /**
   * Fired once per layout frame with a `viewId`-keyed map of all visible views whose solved pixel dimensions changed.
   * @ko 표시 중인 뷰들의 픽셀 크기가 변경될 때 1프레임 단위로 변경된 모든 뷰 이벤트를 `viewId` 키 객체(`Record<string, RedDokiaResizeEvent>`)로 모아 호출하는 리사이즈 콜백.
   *
   * @param events - Batched resize events dictionary keyed by `viewId`
   * @ko @param events - `viewId`를 키로 하는 배치 리사이즈 이벤트 맵
   */
  onViewResize?: (events: Readonly<Record<string, RedDokiaResizeEvent>>) => void;

  /**
   * Active UI language locale (`'en'`, `'ko'`, or `'ja'`, `'en'` by default).
   * @ko 워크벤치 UI 언어 로케일 설정 (`'en'`, `'ko'`, `'ja'`, 기본값 `'en'`).
   */
  locale?: RedDokiaLocale;

  /**
   * Partial UI string overrides — accepts either a flat `Partial<RedDokiaLocaleStrings>` or a per-locale map (`{ ko?: ..., en?: ..., ja?: ... }`).
   * @ko UI 문구를 부분적으로 덮어쓰는 커스텀 문자열 객체입니다. 단일 부분 객체 또는 로케일별 맵(`{ ko, en, ja }`)을 모두 지원합니다.
   */
  localeStrings?: RedDokiaLocaleOverrides;

  /**
   * Whether RedDokia automatically injects its scoped `.rd-*` `<style>` tag into `<head>` (`true` by default).
   * Set to `false` in Strict CSP environments when loading `reddokia/style.css` externally.
   * @ko RedDokia 코어 `.rd-*` `<style>` 태그를 `<head>`에 자동 주입할지 여부 (기본값 `true`). Strict CSP 환경에서 외부 `reddokia/style.css`를 직접 로드할 때 `false`로 설정합니다.
   */
  injectStyles?: boolean;

  /**
   * Optional Content Security Policy (CSP) `nonce` applied to auto-injected `<style>` tags (including pop-out windows).
   * @ko Strict CSP 환경에서 자동 주입되는 `<style>` 태그(팝아웃 창 포함)에 부여할 선택적 `nonce` 문자열.
   */
  styleNonce?: string;

  /**
   * Optional custom favicon URL (or `data:` URI) applied to OS-level native pop-out browser windows.
   * When omitted, pop-out windows inherit `<link rel*="icon">` from the host document and fall back to the built-in RedDokia SVG favicon if the host defines none.
   * @ko OS 네이티브 브라우저 팝아웃 창에 적용할 선택적 커스텀 파비콘 URL (또는 `data:` URI). 생략 시 호스트 문서의 `<link rel*="icon">`을 상속하며, 호스트에 파비콘이 없으면 RedDokia 내장 기본 SVG 파비콘을 사용합니다.
   */
  popoutFavicon?: string;

  /**
   * Optional HTML5 native drag-and-drop handler invoked when OS files or `draggable="true"` elements are dropped onto the docking grid.
   * Returning one or more {@link RedDokiaExternalDragOptions} automatically registers and docks them into the dropped group/zone.
   * @ko OS 파일 탐색기나 `draggable="true"` 요소가 도킹 그리드 위로 드롭될 때 호출되는 선택적 HTML5 네이티브 드롭 핸들러입니다. {@link RedDokiaExternalDragOptions} (또는 배열)를 반환하면 드롭된 그룹/방향에 자동으로 뷰를 생성·도킹합니다.
   *
   * @param event - Native drop event payload (`files`, `targetGroupId`, `zone`, `controller`, etc.)
   * @ko @param event - 네이티브 드롭 이벤트 페이로드 (`files`, `targetGroupId`, `zone`, `controller` 등)
   * @returns Single or array of `RedDokiaExternalDragOptions` to auto-dock, or `void`
   * @ko @returns 자동 도킹할 `RedDokiaExternalDragOptions` 객체(또는 배열) 또는 `void`
   *
   * @example
   * ```ts
   * onExternalNativeDrop: ({ files }) =>
   *   files.map((file, idx) => ({
   *     viewId: `file-${Date.now()}-${idx}`,
   *     templateId: 'editor-template',
   *     title: file.name,
   *     params: { file },
   *   }))
   * ```
   */
  onExternalNativeDrop?: (
    event: RedDokiaExternalNativeDropEvent
  ) => RedDokiaExternalDragOptions | RedDokiaExternalDragOptions[] | void;
}

/**
 * Payload delivered to {@link RedDokiaProps.onExternalNativeDrop} when an OS file or HTML5 `draggable` item is dropped onto the docking grid.
 * @ko OS 파일 또는 HTML5 `draggable` 요소가 도킹 그리드에 드롭되었을 때 {@link RedDokiaProps.onExternalNativeDrop}으로 전달되는 이벤트 페이로드입니다.
 */
export interface RedDokiaExternalNativeDropEvent {
  /**
   * Original browser `DragEvent`.
   * @ko 원본 브라우저 `DragEvent` 객체.
   */
  event: DragEvent;

  /**
   * Browser `DataTransfer` object from the drop event.
   * @ko 드롭 이벤트의 `DataTransfer` 객체.
   */
  dataTransfer: DataTransfer | null;

  /**
   * Convenience array of dropped OS `File` objects (empty if non-file drag).
   * @ko 드롭된 OS `File` 목록 배열 (파일이 아닌 드래그이면 빈 배열).
   */
  files: File[];

  /**
   * Target group ID under the drop cursor, or `null` when dropped on a root edge or empty grid.
   * @ko 드롭 위치의 대상 그룹 ID (루트 외곽 또는 빈 그리드인 경우 `null`).
   */
  targetGroupId: string | null;

  /**
   * Resolved 5-direction docking zone (`'center' | 'left' | 'right' | 'top' | 'bottom'`).
   * @ko 판정된 5방향 도킹 영역 (`'center' | 'left' | 'right' | 'top' | 'bottom'`).
   */
  zone: RedDokiaDockZone;

  /**
   * Viewport client X coordinate at drop time.
   * @ko 드롭 시점의 뷰포트 X 좌표.
   */
  clientX: number;

  /**
   * Viewport client Y coordinate at drop time.
   * @ko 드롭 시점의 뷰포트 Y 좌표.
   */
  clientY: number;

  /**
   * Active workbench controller for custom handling when returning `void`.
   * @ko 반환값 없이 직접 레이아웃을 제어할 때 사용할 `RedDokiaController` 인스턴스.
   */
  controller: RedDokiaController;
}

/**
 * Union of supported icon inputs across framework and Vanilla RedDokia engines (`RedDokiaIcons.*` constant, inline SVG / image URL string, DOM `Node`, or framework icon component/element).
 * @ko 프레임워크 및 Vanilla RedDokia 엔진에서 지원하는 아이콘 입력 값 유니온 타입입니다 (`RedDokiaIcons.*` 상수, 인라인 SVG·이미지 URL 문자열, DOM 노드 또는 프레임워크 아이콘 컴포넌트/엘리먼트).
 */
export type RedDokiaIconValue =
  | RedDokiaIconName
  | (string & {})
  | Node
  | ((className: string) => Node | null)
  | ((props: { className?: string }) => unknown)
  | (new (props: { className?: string }) => unknown)
  | { readonly $$typeof?: symbol; readonly type?: unknown; readonly props?: unknown };

/**
 * Lifecycle object optionally returned by a framework-agnostic view `(container, ctx) => ...` callback.
 * @ko 프레임워크 중립 뷰의 `(container, ctx) => ...` 콜백이 선택적으로 반환할 수 있는 생명주기 핸들 객체입니다.
 */
export interface RedDokiaViewLifecycle<TParams = Record<string, any>> {
  /**
   * Invoked whenever the view's render props (`width`, `height`, `visible`, `groupId`, `params`, etc.) change.
   * @ko 뷰의 렌더 컨텍스트(`width`, `height`, `visible`, `groupId`, `params` 등)가 변경될 때 호출됩니다.
   *
   * @param ctx - Updated view render props
   * @ko @param ctx - 갱신된 뷰 렌더 컨텍스트 Props
   */
  update?: (ctx: RedDokiaViewRenderProps<TParams>) => void;

  /**
   * Invoked when the view or workbench instance is permanently destroyed.
   * @ko 뷰 또는 워크벤치 인스턴스가 완전히 파괴될 때 호출되는 정리(cleanup) 콜백입니다.
   */
  unmount?: () => void;
}

/**
 * Function signature for mounting a framework-agnostic view into its persistent `HTMLElement` host container.
 * @ko 영구 `HTMLElement` 호스트 컨테이너에 프레임워크 중립 뷰를 마운트하는 함수 시그니처입니다.
 *
 * @param container - Persistent `div.rd-view-host` DOM element for this view
 * @ko @param container - 해당 뷰가 마운트될 영구 `div.rd-view-host` DOM 엘리먼트
 * @param context - Initial `RedDokiaViewRenderProps` (`width`, `height`, `active`, `params`, `controller`, etc.)
 * @ko @param context - 초기 `RedDokiaViewRenderProps` 렌더 컨텍스트 (`width`, `height`, `active`, `params`, `controller` 등)
 * @returns Optional cleanup function or `{ update, unmount }` lifecycle handle
 * @ko @returns 선택적 정리(cleanup) 함수 또는 `{ update, unmount }` 생명주기 핸들 객체
 */
export type RedDokiaViewMountHandler<TParams = Record<string, any>> = (
  container: HTMLElement,
  context: RedDokiaViewRenderProps<TParams>
) => void | (() => void) | RedDokiaViewLifecycle<TParams>;

/**
 * Lifecycle returned by custom DOM slot callbacks (`topBar.left`/`right`, `statusBar.left`/`right`, `emptyContents`).
 * @ko 커스텀 DOM 슬롯 콜백(`topBar.left`/`right`, `statusBar.left`/`right`, `emptyContents`)이 반환할 수 있는 생명주기 핸들입니다.
 */
export interface RedDokiaSlotLifecycle<TContext = RedDokiaController> {
  /**
   * Called when slot context updates.
   * @ko 슬롯 컨텍스트가 갱신될 때 호출됩니다.
   *
   * @param ctx - Updated slot context
   * @ko @param ctx - 갱신된 슬롯 컨텍스트
   */
  update?: (ctx: TContext) => void;

  /**
   * Called when the slot DOM is torn down.
   * @ko 슬롯 DOM이 해제될 때 호출됩니다.
   */
  unmount?: () => void;
}

/**
 * Function signature for rendering/mounting custom DOM elements into a shell slot (`topBar.left`/`right`, `statusBar.left`/`right`, or `emptyContents`).
 * @ko 상단 툴바(`topBar.left`/`right`), 하단 상태바(`statusBar.left`/`right`), 또는 빈 본문 영역(`emptyContents`)에 커스텀 DOM 요소를 마운트하는 함수 시그니처입니다.
 *
 * @param container - Slot host DOM element
 * @ko @param container - 커스텀 슬롯이 마운트될 호스트 DOM 엘리먼트
 * @param controller - Active `RedDokiaController` instance
 * @ko @param controller - 활성 `RedDokiaController` 컨트롤러 인스턴스
 * @returns Optional cleanup function or `{ update, unmount }` slot lifecycle handle
 * @ko @returns 선택적 정리(cleanup) 함수 또는 `{ update, unmount }` 슬롯 생명주기 핸들
 */
export type RedDokiaSlotMountHandler = (
  container: HTMLElement,
  controller: RedDokiaController
) => void | (() => void) | RedDokiaSlotLifecycle<RedDokiaController>;

/**
 * Active RedDokia workbench instance returned by `new RedDokia(container, props)`.
 * Directly exposes all {@link RedDokiaController} methods (`openView`, `closeView`, etc.) as well as `.controller`.
 * @ko `new RedDokia(container, props)` 생성 시 반환되는 활성 워크벤치 인스턴스 핸들입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaInstance extends RedDokiaController {
  /**
   * Imperative controller API for inspecting and mutating the workbench state.
   * @ko 워크벤치 상태를 조회하고 제어하는 명령형 컨트롤러 API.
   */
  readonly controller: RedDokiaController;

  /**
   * Root `.reddokia-root` DOM element created inside the host container.
   * @ko 호스트 컨테이너 내부에 생성된 루트 `.reddokia-root` DOM 엘리먼트.
   */
  readonly rootElement: HTMLElement;

  /**
   * Updates workbench props dynamically without destroying or remounting views.
   * @ko 뷰 언마운트 없이 워크벤치 설정 옵션을 동적으로 갱신합니다.
   *
   * @param nextProps - Partial `RedDokiaProps` patch to apply
   * @ko @param nextProps - 동적으로 갱신할 부분 `RedDokiaProps` 옵션 객체
   */
  setOptions: (nextProps: Partial<RedDokiaProps>) => void;

  /**
   * Returns the persistent `HTMLElement` host container for a mounted view ID, or `null` if not yet mounted.
   * @ko 마운트된 특정 뷰 ID의 영구 `HTMLElement` 호스트 컨테이너를 반환합니다 (미마운트 시 `null`).
   *
   * @param viewId - Target view identifier
   * @ko @param viewId - 조회할 대상 뷰 ID
   * @returns Persistent `div.rd-view-host` element, or `null`
   * @ko @returns 영구 `div.rd-view-host` 엘리먼트 (미마운트 시 `null`)
   */
  getViewHostElement: (viewId: string) => HTMLElement | null;

  /**
   * Tears down all event listeners, ResizeObservers, pop-out windows, and DOM nodes created by this instance.
   * @ko 인스턴스가 생성한 모든 이벤트 리스너, ResizeObserver, 팝아웃 창 및 DOM 노드를 정리하고 파괴합니다.
   */
  destroy: () => void;
}


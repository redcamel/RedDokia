/**
 * Core TypeScript definitions, declarative layout/view schemas, geometry contracts, theme tokens, locale dictionaries, and controller interfaces for RedDokia.
 * @ko RedDokia의 핵심 TypeScript 타입 정의, 선언형 레이아웃·뷰 스키마, 지오메트리 계약, 테마 토큰, 다국어 사전 및 컨트롤러 인터페이스 모음입니다.
 *
 * @packageDocumentation
 */

import type React from 'react';

/**
 * Axis direction along which a split container arranges its children.
 * @ko 분할 컨테이너가 자식 노드를 배치하는 축 방향입니다 (`'horizontal'`: 좌우 배치, `'vertical'`: 상하 배치).
 */
export type LayoutOrientation = 'horizontal' | 'vertical';

/**
 * Named peripheral tool-window slot anchored to an outer workbench edge.
 * @ko 워크벤치 외곽 사이드바 및 하단 바에 연결되는 주변부 도구 패널 슬롯 위치입니다.
 */
export type EdgeSlot = 'left-top' | 'left-bottom' | 'right-top' | 'right-bottom' | 'bottom';

/**
 * Semantic role of a tab group used to route newly opened views and govern empty-group retention.
 * @ko 새로 열리는 뷰의 기본 배치 경로와 빈 그룹 유지 정책을 결정하는 그룹 역할입니다.
 */
export type GroupRole = 'tool' | 'document' | 'any';

/**
 * Policy determining whether a group remains in the tree or is pruned once its last view closes.
 * @ko 그룹 내 모든 탭이 닫혔을 때 빈 영역을 유지할지(`'keep'`) 트리에서 제거할지(`'prune'`) 결정하는 정책입니다.
 */
export type EmptyBehavior = 'keep' | 'prune';

/**
 * Space allocation priority evaluated by the layout geometry solver during container resizing.
 * @ko 컨테이너 리사이즈 시 지오메트리 솔버가 공간 배분 순서를 결정할 때 사용하는 제약 우선순위입니다.
 */
export type ConstraintPriority = 'fixed' | 'high' | 'normal';

/**
 * Directional drop zone within a target group or root container during drag-and-dock gestures.
 * @ko 드래그 앤 도킹 시 대상 그룹 또는 루트 컨테이너 내부의 드롭 분할 방향 영역입니다.
 */
export type DockZone = 'center' | 'left' | 'right' | 'top' | 'bottom';

/**
 * Pixel-aligned bounding rectangle relative to the layout container origin.
 * @ko 레이아웃 컨테이너 원점 기준의 픽셀 단위 사각형 영역 좌표 및 크기입니다.
 */
export interface Rect {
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
export interface NodeConstraints {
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
   * Resize allocation priority relative to sibling nodes.
   * @ko 형제 노드 대비 리사이즈 공간 배분 우선순위.
   */
  priority?: ConstraintPriority;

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
export interface GroupNode {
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
   * Semantic role governing view placement and empty-state behavior.
   * @ko 뷰 배치 대상 탐색 및 빈 상태 동작을 결정하는 그룹 역할.
   */
  role?: GroupRole;

  /**
   * Marks the primary center document root group that persists even when all tabs are closed.
   * @ko 모든 탭이 닫혀도 사라지지 않고 보존되는 중앙 기본 문서 그룹인지 여부.
   */
  isCenterRootGroup?: boolean;

  /**
   * Explicit empty-group retention policy when the last tab in this group closes.
   * @ko 마지막 탭이 닫혔을 때 빈 그룹을 유지할지 제거할지 결정하는 정책.
   */
  emptyBehavior?: EmptyBehavior;

  /**
   * Associated peripheral edge-bar slot if this group acts as a docked tool sidebar/panel.
   * @ko 이 그룹이 외곽 사이드바/하단 슬롯에 연결된 경우 해당 슬롯 식별자.
   */
  edgeSlot?: EdgeSlot;

  /**
   * Min/max dimension bounds and snap/fixed constraints for this group.
   * @ko 이 그룹에 적용되는 최소/최대 크기 및 스냅·고정 제약 조건.
   */
  constraints?: NodeConstraints;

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
export interface SplitNode {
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
  orientation: LayoutOrientation;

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
   * Marks the primary center workspace stage container protected from automatic pruning.
   * @ko 자동 가지치기(prune)로부터 보호되는 중앙 메인 작업 스테이지 컨테이너 여부.
   */
  isCenterStage?: boolean;

  /**
   * Size bounds and resize priority constraints applied to this split branch.
   * @ko 이 분할 컨테이너에 적용되는 크기 제한 및 리사이즈 제약 조건.
   */
  constraints?: NodeConstraints;

  /**
   * Ordered child layout nodes (`GroupNode` or nested `SplitNode`).
   * @ko 분할 축 순서대로 배치된 자식 레이아웃 노드 목록.
   */
  children: LayoutNode[];
}

/**
 * Discriminated union of any node (`GroupNode` or `SplitNode`) in the normalized layout tree.
 * @ko 정규화된 레이아웃 트리를 구성하는 모든 노드(`GroupNode` 또는 `SplitNode`) 유니온 타입입니다.
 */
export type LayoutNode = GroupNode | SplitNode;

/**
 * Declarative authoring schema for defining a tabbed group in `defaultLayout` or layout presets.
 * @ko 초기 레이아웃(`defaultLayout`)이나 프리셋 정의 시 탭 그룹을 선언적으로 작성하기 위한 스키마입니다.
 */
export interface RedDokiaGroupSchema {
  /**
   * Optional stable group ID (auto-generated if omitted).
   * @ko 선택적 고유 그룹 ID (생략 시 자동 생성).
   */
  id?: string;

  /**
   * Optional node kind shorthand (`'group'` or `'tabset'`).
   * @ko 그룹 노드 타입 표기 (`'group'` 또는 `'tabset'`, 생략 가능).
   */
  type?: 'group' | 'tabset';

  /**
   * Semantic role (`'tool'`, `'document'`, or `'any'`).
   * @ko 그룹의 역할 구분 (`'tool'`, `'document'`, `'any'`).
   */
  role?: GroupRole;

  /**
   * Initial ordered array of view IDs to open in this group.
   * @ko 초기 렌더링 시 이 그룹에 순서대로 열릴 뷰 ID 배열.
   */
  views: string[];

  /**
   * Shorthand alias for `activeViewId` specifying the initially selected tab.
   * @ko 초기 활성 탭 뷰 ID를 지정하는 `activeViewId`의 단축 별칭.
   */
  activeView?: string | null;

  /**
   * View ID of the initially active tab (defaults to the first entry in `views`).
   * @ko 초기 활성화할 탭의 뷰 ID (생략 시 `views`의 첫 번째 뷰 선택).
   */
  activeViewId?: string | null;

  /**
   * Relative flex weight or initial size share among siblings.
   * @ko 형제 노드 간 상대적 크기 비율 가중치.
   */
  size?: number;

  /**
   * Alias for `size` representing relative flex weight.
   * @ko 상대적 비율 가중치를 지정하는 `size`의 별칭.
   */
  weight?: number;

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
   * Whether the group starts in a collapsed state.
   * @ko 초기 렌더링 시 접힌 상태로 시작할지 여부.
   */
  collapsed?: boolean;

  /**
   * Binds this group to a peripheral workbench edge-bar slot.
   * @ko 이 그룹을 특정 외곽 사이드바/하단 슬롯(`EdgeSlot`)에 바인딩합니다.
   */
  edgeSlot?: EdgeSlot;

  /**
   * Designates this group as the persistent center document root area.
   * @ko 모든 탭이 닫혀도 빈 영역이 유지되는 중앙 메인 문서 루트 그룹으로 지정할지 여부.
   */
  centerStage?: boolean;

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
}

/**
 * Declarative authoring schema for defining a row/column split container in `defaultLayout`.
 * @ko 초기 레이아웃(`defaultLayout`)에서 가로(`'row'`) 또는 세로(`'col'`) 분할 컨테이너를 선언적으로 정의하는 스키마입니다.
 */
export interface RedDokiaSplitSchema {
  /**
   * Optional stable split container ID (auto-generated if omitted).
   * @ko 선택적 분할 컨테이너 고유 ID (생략 시 자동 생성).
   */
  id?: string;

  /**
   * Split layout shorthand (`'row'` for horizontal, `'col'` for vertical, or `'split'` with `orientation`).
   * @ko 분할 컨테이너 타입 (`'row'`: 좌우 배치, `'col'`: 상하 배치, `'split'`: `orientation` 병행 지정).
   */
  type: 'row' | 'col' | 'split';

  /**
   * Explicit axis orientation when `type` is `'split'`.
   * @ko `type`이 `'split'`일 때 명시하는 분할 축 방향.
   */
  orientation?: LayoutOrientation;

  /**
   * Relative flex weight or size share within the parent split.
   * @ko 부모 분할 컨테이너 내에서의 상대적 크기 비율 가중치.
   */
  size?: number;

  /**
   * Alias for `size` representing relative flex weight.
   * @ko 상대적 비율 가중치를 지정하는 `size`의 별칭.
   */
  weight?: number;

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
   * Whether the split container starts collapsed.
   * @ko 초기 렌더링 시 접힌 상태로 시작할지 여부.
   */
  collapsed?: boolean;

  /**
   * Marks this split branch as the primary center workspace stage.
   * @ko 이 분할 컨테이너를 중앙 메인 작업 영역(`isCenterStage`)으로 지정할지 여부.
   */
  centerStage?: boolean;

  /**
   * Child split or group schemas arranged along this container's axis.
   * @ko 분할 축을 따라 배치될 자식 스키마 노드 배열.
   */
  children: RedDokiaLayoutNodeSchema[];
}

/**
 * Union of declarative schema nodes, view-ID array shorthand (`string[]`), or normalized runtime nodes accepted inside a layout tree.
 * @ko 레이아웃 트리 내부 자식으로 허용되는 선언형 스키마 노드, 뷰 ID 배열 단축 표기(`string[]`), 또는 정규화된 런타임 노드의 유니온 타입입니다.
 */
export type RedDokiaLayoutNodeSchema =
  | RedDokiaSplitSchema
  | RedDokiaGroupSchema
  | string[]
  | LayoutNode;

/**
 * Preferred initial workspace zone or edge slot for a view when `defaultLayout` is omitted.
 * @ko `defaultLayout`을 생략했을 때 뷰가 자동 배치될 기본 영역 또는 외곽 슬롯 위치입니다 (`'left'`는 `'left-top'`, `'right'`는 `'right-top'`으로 매핑).
 */
export type RedDokiaDefaultSlot = EdgeSlot | 'left' | 'right' | 'center';

/**
 * Value accepted for any zone (`left`, `leftBottom`, `center`, `right`, `rightBottom`, `bottom`) in {@link RedDokiaZoneLayoutShorthand}.
 * @ko 영역 스키마({@link RedDokiaZoneLayoutShorthand})의 각 위치(`left`, `leftBottom`, `center`, `right`, `rightBottom`, `bottom`)에 지정할 수 있는 값 타입입니다 (뷰 ID 배열, 그룹 옵션 객체, 또는 중첩 분할 객체).
 */
export type RedDokiaZoneValue =
  | string[]
  | RedDokiaGroupSchema
  | RedDokiaSplitSchema;

/**
 * Concise flat zone map shorthand accepted by `defaultLayout` and layout presets in place of a nested split tree.
 * @ko 중첩 분할 트리 대신 `defaultLayout` 및 프리셋에 바로 전달할 수 있는 평면 영역(Zone) 축약 레이아웃 명세입니다.
 */
export interface RedDokiaZoneLayoutShorthand {
  /**
   * Views or group/split configuration placed in the primary left sidebar (`edgeSlot: 'left-top'`).
   * @ko 좌측 상단 사이드바(`edgeSlot: 'left-top'`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  left?: RedDokiaZoneValue;

  /**
   * Views or group/split configuration placed in the secondary lower-left sidebar (`edgeSlot: 'left-bottom'`).
   * @ko 좌측 하단 사이드바(`edgeSlot: 'left-bottom'`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  leftBottom?: RedDokiaZoneValue;

  /**
   * Views or group/split configuration placed in the central document workspace (`centerStage: true`).
   * @ko 중앙 메인 문서 영역(`centerStage: true`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  center?: RedDokiaZoneValue;

  /**
   * Views or group/split configuration placed in the primary right sidebar (`edgeSlot: 'right-top'`).
   * @ko 우측 상단 사이드바(`edgeSlot: 'right-top'`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  right?: RedDokiaZoneValue;

  /**
   * Views or group/split configuration placed in the secondary lower-right sidebar (`edgeSlot: 'right-bottom'`).
   * @ko 우측 하단 사이드바(`edgeSlot: 'right-bottom'`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  rightBottom?: RedDokiaZoneValue;

  /**
   * Views or group/split configuration placed in the bottom tool panel (`edgeSlot: 'bottom'`).
   * @ko 하단 도구 패널(`edgeSlot: 'bottom'`)에 배치할 뷰 ID 배열, 그룹 옵션 객체, 또는 분할 구조.
   */
  bottom?: RedDokiaZoneValue;
}

/**
 * Root layout tree definition or flat zone shorthand accepted by `defaultLayout` and layout presets.
 * @ko `defaultLayout` 및 레이아웃 프리셋의 최상위 루트로 전달되는 레이아웃 스키마(트리 또는 평면 영역 축약 객체) 타입입니다.
 */
export type RedDokiaLayoutSchema =
  | RedDokiaSplitSchema
  | SplitNode
  | RedDokiaZoneLayoutShorthand;

/**
 * Computed pixel bounding box and render metadata for a docked or slide-over group.
 * @ko 도킹 그리드 또는 슬라이드 오버 드로어 그룹의 계산된 픽셀 좌표 및 렌더링 메타데이터입니다.
 */
export interface GroupGeometry extends Rect {
  /**
   * Whether the group is currently collapsed and hidden from the grid.
   * @ko 그룹이 현재 접혀서 그리드에서 숨겨진 상태인지 여부.
   */
  collapsed: boolean;

  /**
   * Whether this group is rendered as an overlay slide-over drawer rather than occupying grid space.
   * @ko 이 그룹이 그리드 공간을 차지하지 않는 슬라이드 오버(Slide-Over) 드로어 오버레이로 렌더링되는지 여부.
   */
  drawer?: boolean;

  /**
   * Reference to the underlying normalized `GroupNode` in the layout tree.
   * @ko 레이아웃 트리 내 원본 `GroupNode` 참조.
   */
  node: GroupNode;
}

/**
 * Computed viewport geometry and visibility state for an individual view body.
 * @ko 개별 뷰 컨텐츠 영역의 계산된 뷰포트 좌표, 가시성 및 레이어 상태입니다.
 */
export interface ViewGeometry extends Rect {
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
   * Whether this view is currently hosted inside a slide-over edge drawer.
   * @ko 이 뷰가 현재 슬라이드 오버 드로어 패널 내부에 속해 있는지 여부.
   */
  drawer?: boolean;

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
export interface SashGeometry {
  /**
   * Unique identifier of the sash handle.
   * @ko 새시 핸들의 고유 식별자.
   */
  id: string;

  /**
   * ID of the parent `SplitNode` governed by this sash.
   * @ko 이 새시가 속한 부모 `SplitNode`의 ID.
   */
  splitId: string;

  /**
   * Orientation of the parent split (`'horizontal'` produces a vertical divider; `'vertical'` produces a horizontal divider).
   * @ko 부모 분할 컨테이너의 방향 (`'horizontal'`일 때 세로 구분선, `'vertical'`일 때 가로 구분선).
   */
  orientation: LayoutOrientation;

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
  rect: Rect;
}

/**
 * 2D corner intersection handle where a horizontal split sash and a vertical split sash cross.
 * @ko 가로 분할 새시와 세로 분할 새시가 교차하여 2축 동시 리사이즈를 지원하는 코너 교차점 지오메트리입니다.
 */
export interface SashIntersectionGeometry {
  /**
   * Unique identifier of the 2D intersection handle.
   * @ko 2D 교차점 핸들의 고유 식별자.
   */
  id: string;

  /**
   * Horizontal-split sash (`orientation: 'horizontal'`) participating in the intersection.
   * @ko 교차점을 구성하는 가로 분할(`orientation: 'horizontal'`) 새시 정보.
   */
  horizSash: SashGeometry;

  /**
   * Vertical-split sash (`orientation: 'vertical'`) participating in the intersection.
   * @ko 교차점을 구성하는 세로 분할(`orientation: 'vertical'`) 새시 정보.
   */
  vertSash: SashGeometry;

  /**
   * Hit-box rectangle of the 2D corner handle in pixels.
   * @ko 픽셀 단위의 2D 코너 드래그 히트박스 영역.
   */
  rect: Rect;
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
   * Whether the floating window is rolled up to its title bar only.
   * @ko 플로팅 창이 헤더 타이틀 바만 남기고 접혀 있는(Roll-up) 상태인지 여부.
   */
  collapsed?: boolean;

  /**
   * Whether the floating window is maximized to fill the workbench container.
   * @ko 플로팅 창이 워크벤치 전체 영역으로 최대화되어 있는지 여부.
   */
  maximized?: boolean;

  /**
   * Saved pre-maximize bounding rectangle restored when un-maximizing.
   * @ko 최대화 해제 시 원래 위치와 크기로 되돌리기 위해 저장된 이전 영역 정보.
   */
  restoreRect?: Rect;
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
}

/**
 * Complete output of the headless layout geometry solver for a given container viewport.
 * @ko 주어진 컨테이너 뷰포트 크기에 대해 헤드리스 지오메트리 솔버가 산출한 전체 좌표 계산 결과입니다.
 */
export interface SolvedGeometry {
  /**
   * Bounding rectangles indexed by layout node ID (`SplitNode` and `GroupNode`).
   * @ko 모든 레이아웃 노드(`SplitNode`, `GroupNode`) ID별 픽셀 영역 맵.
   */
  nodeRects: Record<string, Rect>;

  /**
   * Computed group geometries indexed by `GroupNode` ID.
   * @ko 그룹 노드 ID별 상세 그룹 지오메트리 맵.
   */
  groupRects: Record<string, GroupGeometry>;

  /**
   * Computed view content geometries indexed by view ID (including docked, drawer, and floating views).
   * @ko 도킹·드로어·플로팅 뷰를 모두 포함한 뷰 ID별 컨텐츠 뷰포트 지오메트리 맵.
   */
  viewRects: Record<string, ViewGeometry>;

  /**
   * Interactive 1D sash handles between visible split children.
   * @ko 화면에 표시되는 분할 자식 노드들 사이의 1축 리사이즈 새시 목록.
   */
  sashes: SashGeometry[];

  /**
   * Interactive 2D corner handles where orthogonal sashes intersect.
   * @ko 수직·수평 새시가 만나는 2축 동시 리사이즈 코너 핸들 목록.
   */
  intersections: SashIntersectionGeometry[];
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
export type DockHitKind =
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
  zone: DockZone | null;

  /**
   * Target peripheral edge slot when hovering over an edge bar (`kind === 'edge-slot'`).
   * @ko 외곽 사이드바/하단 바 슬롯 위에 드롭할 때의 대상 `EdgeSlot` (해당 없으면 `null`).
   */
  edgeSlot: EdgeSlot | null;

  /**
   * Zero-based insertion index when reordering or inserting directly into a tab bar.
   * @ko 탭 바 내부의 특정 순서 위치로 삽입할 때의 0 기반 인덱스 (해당 없으면 `null`).
   */
  tabInsertIndex: number | null;

  /**
   * Bounding box in pixels used to render the translucent dock drop preview overlay.
   * @ko 반투명 도킹 드롭 가이드 프리뷰를 렌더링할 픽셀 영역 좌표.
   */
  previewRect: Rect;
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
   * Human-readable theme display name shown in menus and the command palette.
   * @ko 메뉴 및 커맨드 팔레트에 표시되는 테마 이름.
   */
  label: string;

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
   * Top toolbar background color (`--rd-toolbar-bg`).
   * @ko 상단 툴바 배경색 (`--rd-toolbar-bg`).
   */
  toolbarBg?: string;

  /**
   * Peripheral edge stripe bar background color (`--rd-stripe-bg`).
   * @ko 좌·우 외곽 사이드 레일 배경색 (`--rd-stripe-bg`).
   */
  stripeBg?: string;

  /**
   * Tab group header bar background color (`--rd-group-header-bg`).
   * @ko 탭 그룹 상단 헤더 바 배경색 (`--rd-group-header-bg`).
   */
  groupHeaderBg?: string;

  /**
   * Center document/editor group content background color (`--rd-editor-bg`).
   * @ko 중앙 문서/에디터 그룹 컨텐츠 영역 배경색 (`--rd-editor-bg`).
   */
  editorBg?: string;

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
   * Secondary accent color (`--rd-accent-teal`).
   * @ko 보조 포인트 강조색 (`--rd-accent-teal`).
   */
  accentTeal?: string;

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
   * Semantic warning indicator color (`--rd-color-warning`).
   * @ko 경고 상태 시맨틱 색상 (`--rd-color-warning`).
   */
  colorWarning?: string;

  /**
   * Semantic success indicator color (`--rd-color-success`).
   * @ko 성공/정상 상태 시맨틱 색상 (`--rd-color-success`).
   */
  colorSuccess?: string;

  /**
   * Semantic danger/destructive action color (`--rd-color-danger`).
   * @ko 위험/삭제 액션 시맨틱 색상 (`--rd-color-danger`).
   */
  colorDanger?: string;
}

/**
 * Descriptor registering a panel or document view's metadata, constraints, and React renderer.
 * @ko 개별 패널 또는 문서 뷰의 메타데이터, 탭 동작 옵션, 크기 제약 및 React 렌더러를 정의하는 명세입니다.
 */
export interface RedDokiaViewSpec<TParams = Record<string, any>> {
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
   * Display title shown on the tab, edge bar button, and command palette (defaults to a humanized label derived from `id` when omitted).
   * @ko 탭 헤더, 엣지 바 버튼 및 커맨드 팔레트에 표시되는 뷰 제목 (생략 시 `id`로부터 자동 생성).
   */
  title?: string;

  /**
   * Icon rendered alongside the view title (built-in icon name, React node, or icon component).
   * @ko 뷰 제목 옆에 표시되는 아이콘 (내장 아이콘 이름 문자열, React 노드 또는 아이콘 컴포넌트).
   */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;

  /**
   * Preferred group role (`'tool'`, `'document'`, or `'any'`) when opening this view without an explicit target group.
   * @ko 대상 그룹 지정 없이 뷰를 열 때 우선 배치될 기본 그룹 역할 (`'tool'`, `'document'`, `'any'`).
   */
  defaultRole?: GroupRole;

  /**
   * Preferred initial zone or edge slot (`'left'`, `'right'`, `'bottom'`, `'center'`, or any `EdgeSlot`) when `defaultLayout` is omitted.
   * @ko `defaultLayout` 생략 시 이 뷰가 자동으로 배치될 기본 영역 또는 엣지 슬롯 (`'left'`, `'right'`, `'bottom'`, `'center'` 또는 `EdgeSlot`).
   */
  defaultSlot?: RedDokiaDefaultSlot;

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
   * Allows inline double-click/context-menu tab title renaming by the user (`false` by default).
   * @ko 사용자가 탭 제목을 인라인 편집으로 변경할 수 있는지 여부 (기본값 `false`).
   */
  renamable?: boolean;

  /**
   * Opens the view in transient italic preview mode until promoted or edited.
   * @ko 확정되기 전까지 임시 이탤릭체 프리뷰 탭 모드로 열지 여부.
   */
  preview?: boolean;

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
   * Mounts the view's React tree immediately even before its tab is first activated (`false` = lazy mount on first activation).
   * @ko 탭이 최초 활성화되기 전에도 즉시 마운트할지 여부 (기본값 `false`: 최초 활성화 시 지연 마운트 후 Zero-Unmount 유지).
   */
  eagerMount?: boolean;

  /**
   * Custom serializable parameters passed into the view's `component` or `render` callback.
   * @ko 뷰의 `component` 또는 `render` 콜백으로 전달되는 사용자 정의 직렬화 가능 파라미터 객체.
   */
  params?: TParams;

  /**
   * Component or mount handler used to render this view's content body across React, Vue, Svelte, or Vanilla environments.
   * @ko 이 뷰의 본문 컨텐츠를 렌더링할 컴포넌트 또는 DOM 마운트 핸들러 (React, Vue, Svelte, Vanilla 전 환경 단일 인터페이스).
   */
  component?:
    | React.ComponentType<RedDokiaViewRenderProps<TParams>>
    | RedDokiaViewMountHandler<TParams>
    | (new (options: {
        target: HTMLElement;
        anchor?: Node | null;
        props: RedDokiaViewRenderProps<TParams>;
      }) => any)
    | Record<string, any>;

  /**
   * Inline render function used to render this view's content body when `component` is not provided.
   * @ko `component` 대신 인라인 함수 형태로 뷰 본문을 렌더링할 콜백.
   */
  render?: (props: RedDokiaViewRenderProps<TParams>) => React.ReactNode;

  /**
   * Framework-agnostic DOM mount callback invoked once into the view's persistent `HTMLElement` host container.
   * Can be used in Vanilla JS/TS, Vue, Svelte, Angular, Web Components, or Canvas/WebGPU views.
   * @ko 프레임워크 중립적인 영구 `HTMLElement` 호스트 컨테이너에 최초 1회 호출되는 DOM 마운트 콜백입니다 (Vanilla JS/TS, Vue, Svelte, Angular, Web Components, Canvas/WebGPU 뷰 지원).
   */
  mount?: RedDokiaViewMountHandler<TParams>;
}

/**
 * Alias for {@link RedDokiaViewSpec} used in declarative `viewsSchema.ts` registries.
 * @ko 선언형 뷰 레지스트리(`viewsSchema.ts`) 작성 시 사용하는 {@link RedDokiaViewSpec}의 타입 별칭입니다.
 */
export type RedDokiaViewSchema<TParams = Record<string, any>> =
  RedDokiaViewSpec<TParams>;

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
   * Base registered view ID to inherit `component`/`render` and default metadata from.
   * @ko 렌더러(`component`/`render`)와 기본 메타데이터를 상속받을 원본 템플릿 뷰 ID.
   */
  templateId?: string;

  /**
   * Override tab title for the opened view.
   * @ko 열리는 뷰에 적용할 탭 제목 오버라이드.
   */
  title?: string;

  /**
   * Override icon for the opened view.
   * @ko 열리는 뷰에 적용할 아이콘 오버라이드.
   */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;

  /**
   * Override badge value for the opened view.
   * @ko 열리는 뷰에 적용할 배지 텍스트 또는 숫자.
   */
  badge?: string | number;

  /**
   * Preferred group role used when `targetGroupId` is omitted.
   * @ko `targetGroupId` 생략 시 배치 대상 그룹 탐색에 사용할 기본 역할.
   */
  defaultRole?: GroupRole;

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
   * Whether the opened tab allows inline renaming.
   * @ko 탭 제목 인라인 이름 변경 허용 여부.
   */
  renamable?: boolean;

  /**
   * Opens as a transient preview tab (replaces any existing preview tab in the target group).
   * @ko 대상 그룹의 기존 프리뷰 탭을 대체하는 임시 프리뷰 모드로 열지 여부.
   */
  preview?: boolean;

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
  component?:
    | React.ComponentType<RedDokiaViewRenderProps<TParams>>
    | RedDokiaViewMountHandler<TParams>
    | (new (options: {
        target: HTMLElement;
        anchor?: Node | null;
        props: RedDokiaViewRenderProps<TParams>;
      }) => any)
    | Record<string, any>;

  /**
   * Runtime render callback for dynamically registered views.
   * @ko 동적으로 열리는 뷰에 연결할 런타임 렌더 함수.
   */
  render?: (props: RedDokiaViewRenderProps<TParams>) => React.ReactNode;

  /**
   * Runtime DOM mount callback for dynamically registered views in Vanilla or multi-framework hosts.
   * @ko 동적으로 열리는 뷰에 연결할 런타임 Vanilla/멀티 프레임워크 DOM 마운트 콜백.
   */
  mount?: RedDokiaViewMountHandler<TParams>;
}

/**
 * Partial mutable metadata patch accepted by `controller.updateView(viewId, patch)` and persisted in `runtimeViews`.
 * @ko `controller.updateView(viewId, patch)`로 부분 갱신하거나 `runtimeViews` 스냅샷에 직렬화되는 뷰 메타데이터 패치 타입입니다.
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
   * Visibility flags for the peripheral left, right, and bottom edge bars.
   * @ko 좌·우·하단 외곽 엣지 바의 표시 상태 플래그.
   */
  edgeBars: {
    left: boolean;
    right: boolean;
    bottom: boolean;
  };

  /**
   * Per-slot map indicating which `EdgeSlot` panels operate in Slide-Over Drawer mode.
   * @ko 각 `EdgeSlot`이 슬라이드 오버(Slide-Over) 드로어 오버레이 모드로 동작하는지 나타내는 맵.
   */
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;

  /**
   * Whether the bottom workbench status bar is visible.
   * @ko 워크벤치 최하단 상태 표시줄(StatusBar) 표시 여부.
   */
  statusBarVisible: boolean;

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
   * Root `SplitNode` of the normalized docked layout tree.
   * @ko 정규화된 도킹 그리드 레이아웃 트리의 최상위 루트 `SplitNode`.
   */
  rootGrid: SplitNode;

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

  /**
   * Optional schema version string used for persistence compatibility checks.
   * @ko 스토리지 영속성 호환성 검증에 사용되는 선택적 스키마 버전 문자열.
   */
  version?: string;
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
   * @ko 저장된 좌·우·하단 엣지 바 표시 여부.
   */
  edgeBars: {
    left: boolean;
    right: boolean;
    bottom: boolean;
  };

  /**
   * Persisted Slide-Over Drawer mode flags per `EdgeSlot`.
   * @ko `EdgeSlot`별 슬라이드 오버 드로어 모드 설정 상태.
   */
  edgeDrawerSlots?: Partial<Record<EdgeSlot, boolean>>;

  /**
   * Persisted bottom status bar visibility flag.
   * @ko 하단 상태 표시줄 표시 여부.
   */
  statusBarVisible: boolean;

  /**
   * Persisted focused group ID.
   * @ko 저장된 포커스 활성 그룹 ID.
   */
  activeGroupId: string;

  /**
   * Persisted root `SplitNode` of the docked layout tree.
   * @ko 저장된 도킹 그리드 루트 `SplitNode` 트리.
   */
  rootGrid: SplitNode;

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
 * Lookup result returned when scanning the layout tree for peripheral `EdgeSlot` groups and side columns.
 * @ko 레이아웃 트리에서 좌·우 사이드 컬럼 및 외곽 `EdgeSlot` 그룹 노드를 탐색한 스캔 결과입니다.
 */
export interface EdgeGroupsScanResult {
  /**
   * Left vertical tool column split node, if present.
   * @ko 좌측 사이드바 세로 분할 컬럼 노드 (없으면 `null`).
   */
  leftCol: SplitNode | null;
  /**
   * Group bound to the `'left-top'` edge slot, if present.
   * @ko `'left-top'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  leftTop: GroupNode | null;
  /**
   * Group bound to the `'left-bottom'` edge slot, if present.
   * @ko `'left-bottom'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  leftBottom: GroupNode | null;
  /**
   * Right vertical tool column split node, if present.
   * @ko 우측 사이드바 세로 분할 컬럼 노드 (없으면 `null`).
   */
  rightCol: SplitNode | null;
  /**
   * Group bound to the `'right-top'` edge slot, if present.
   * @ko `'right-top'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  rightTop: GroupNode | null;
  /**
   * Group bound to the `'right-bottom'` edge slot, if present.
   * @ko `'right-bottom'` 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  rightBottom: GroupNode | null;
  /**
   * Group bound to the `'bottom'` edge slot, if present.
   * @ko `'bottom'` 하단 슬롯에 바인딩된 그룹 노드 (없으면 `null`).
   */
  bottom: GroupNode | null;
  /**
   * Whether at least one left-edge group is currently expanded in the grid.
   * @ko 좌측 사이드바에 펼쳐진 그룹이 하나 이상 존재하는지 여부.
   */
  leftVisible: boolean;
  /**
   * Whether at least one right-edge group is currently expanded in the grid.
   * @ko 우측 사이드바에 펼쳐진 그룹이 하나 이상 존재하는지 여부.
   */
  rightVisible: boolean;
}

/**
 * Custom or built-in executable command entry displayed in the Command Palette (`Ctrl/Cmd+K`).
 * @ko 커맨드 팔레트(`Ctrl/Cmd+K`)에 등록되어 검색 및 실행 가능한 명령어 항목입니다.
 */
export interface RedDokiaCommandItem {
  /**
   * Unique identifier of the command.
   * @ko 명령어의 고유 식별자.
   */
  id: string;

  /**
   * Searchable display label shown in the command palette list.
   * @ko 커맨드 팔레트 목록에 표시되고 검색 대상이 되는 명령어 이름.
   */
  label: string;

  /**
   * Optional category prefix badge (e.g. `'Layout'`, `'View'`, `'File'`).
   * @ko 선택적 카테고리 분류 라벨 (예: `'Layout'`, `'View'`, `'File'`).
   */
  category?: string;

  /**
   * Optional human-readable keyboard shortcut hint displayed on the right side (e.g. `'Ctrl+S'`).
   * @ko 우측에 표시할 단축키 안내 문자열 (예: `'Ctrl+S'`).
   */
  shortcut?: string;

  /**
   * Optional icon rendered next to the command label.
   * @ko 명령어 항목 좌측에 표시할 선택적 아이콘.
   */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;

  /**
   * Callback invoked when the user triggers the command.
   * @ko 명령어 선택 실행 시 호출되는 액션 콜백.
   */
  action?: () => void;

  /**
   * Optional controller-aware callback invoked when the user triggers the command.
   * @ko 명령어 실행 시 컨트롤러 인스턴스와 함께 호출되는 선택적 콜백.
   */
  run?: (controller: RedDokiaController) => void;
}

/**
 * Named workspace layout preset selectable from the TopBar Layout menu or Command Palette.
 * @ko 상단 Layout 메뉴 또는 커맨드 팔레트에서 즉시 전환할 수 있는 워크스페이스 레이아웃 프리셋입니다.
 */
export interface RedDokiaLayoutPreset {
  /**
   * Unique preset identifier.
   * @ko 프리셋 고유 식별자.
   */
  id: string;

  /**
   * Display name of the preset shown in menus.
   * @ko 메뉴 및 팔레트에 표시되는 프리셋 이름.
   */
  label: string;

  /**
   * Optional short description or subtitle explaining the preset layout.
   * @ko 프리셋 구성을 설명하는 선택적 보조 설명 문구.
   */
  description?: string;

  /**
   * Optional leading icon for the preset menu item.
   * @ko 프리셋 메뉴 항목에 표시할 선택적 아이콘.
   */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;

  /**
   * Optional theme ID automatically applied when this preset is selected.
   * @ko 프리셋 선택 시 함께 적용할 선택적 테마 ID.
   */
  themeId?: string;

  /**
   * Static declarative layout schema applied when this preset is selected.
   * @ko 프리셋 선택 시 적용할 정적 레이아웃 스키마 (`createLayout`과 택일).
   */
  layout?: RedDokiaLayoutSchema;

  /**
   * Factory returning a fresh layout schema dynamically when this preset is selected.
   * @ko 프리셋 선택 시점에 동적으로 새 레이아웃 스키마를 생성하여 반환하는 팩토리 함수.
   */
  createLayout?: () => RedDokiaLayoutSchema;
}

/**
 * Built-in locale code supported by RedDokia (`'ko'` for Korean, `'en'` for English).
 * @ko RedDokia가 기본 지원하는 UI 언어 로케일 코드입니다 (`'ko'`: 한국어, `'en'`: 영어).
 */
export type RedDokiaLocale = 'ko' | 'en';

/**
 * Complete dictionary of localizable UI labels, tooltips, menu items, command palette hints, and toast messages used across RedDokia.
 * Pass a `Partial<RedDokiaLocaleStrings>` via `localeStrings` on `RedDokia` to customize individual strings.
 * @ko RedDokia 전반의 메뉴, 툴팁, 컨텍스트 메뉴, 커맨드 팔레트, 상태바 및 토스트 알림에 사용되는 다국어 UI 문자열 사전 인터페이스입니다. `RedDokia`의 `localeStrings` prop에 부분 객체를 전달하여 원하는 문구만 개별 커스터마이징할 수 있습니다.
 */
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

  // GridGroupView & Sash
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

  // TabContextMenu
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

  // CommandPalette
  palettePlaceholder: string;
  paletteEmpty: string;
  paletteClearTooltip?: string;
  paletteFooterHint?: string;
  quickSwitcherTitle?: string;
  cmdQuickSwitcher?: string;
  cmdEqualizeSplits?: string;
  cmdExportLayoutJson?: string;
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

  // Floating & Pop-out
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

  // Drag HUD & Toasts
  hudSwapGroups?: string;
  hudHoldAltTearOff?: string;
  toastLayoutReset: string;
  toastGroupSwapped: string;
  toastPresetApplied?: string;
  toastLayoutJsonCopied?: string;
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
 * Imperative workbench controller exposed via `onReady`, view render props, and customization callbacks.
 * Provides programmatic control over views, tab states, splits, floating/pop-out windows, themes, locales, snapshots, and undo/redo history.
 * @ko `onReady` 및 각 렌더 콜백으로 전달되는 워크벤치 명령형 컨트롤러 인터페이스입니다. 뷰 열기/닫기, 탭 상태 제어, 분할·도킹, 플로팅·팝아웃 창, 테마·다국어, JSON 직렬화 및 Undo/Redo 히스토리를 프로그래밍 방식으로 제어합니다.
 */
export interface RedDokiaController {
  /**
   * Opens an existing registered view or spawns a dynamic view in the target group (activates it if already open).
   * @ko 등록된 뷰를 열거나 대상 그룹에 동적 뷰를 생성하여 활성화합니다 (이미 열려 있는 경우 해당 탭으로 포커스 이동).
   */
  openView: (
    viewId: string,
    targetGroupOrOptions?: string | RedDokiaOpenViewOptions
  ) => void;

  /**
   * Patches mutable runtime metadata (`title`, `badge`, `dirty`, `params`, constraints, etc.) of a view.
   * @ko 특정 뷰의 런타임 메타데이터(`title`, `badge`, `dirty`, `params`, 크기 제약 등)를 부분 갱신합니다.
   */
  updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) => void;

  /**
   * Dynamically registers a new `RedDokiaViewSpec` at runtime and optionally opens it immediately.
   * @ko 런타임에 새로운 `RedDokiaViewSpec`을 동적 등록하고 선택적으로 즉시 탭으로 엽니다.
   */
  registerView: <TParams = Record<string, any>>(
    spec: RedDokiaViewSpec<TParams>,
    options?: { open?: boolean; targetGroupId?: string }
  ) => void;

  /**
   * Toggles the pinned state of a tab within its host group.
   * @ko 호스트 그룹 내에서 지정한 탭의 고정(Pin) 상태를 토글합니다.
   */
  togglePinView: (viewId: string) => void;

  /**
   * Sets or clears the unsaved-changes (`dirty`) indicator on a view tab.
   * @ko 특정 뷰 탭의 미저장 변경사항(`dirty`) 표시 상태를 설정하거나 해제합니다.
   */
  setViewDirty: (viewId: string, dirty: boolean) => void;

  /**
   * Updates the display title of a view tab.
   * @ko 특정 뷰 탭의 표시 제목을 새 이름으로 변경합니다.
   */
  renameView: (viewId: string, newTitle: string) => void;

  /**
   * Promotes a transient italic preview tab into a permanent open tab.
   * @ko 임시 프리뷰(이탤릭) 상태의 탭을 일반 정규 탭으로 승격하여 유지합니다.
   */
  promotePreviewView: (viewId: string) => void;

  /**
   * Closes a view tab (respecting `onBeforeCloseView` guards if configured).
   * @ko 지정한 뷰 탭을 닫습니다 (`onBeforeCloseView` 가드가 설정된 경우 승인 여부를 따름).
   */
  closeView: (viewId: string) => void;

  /**
   * Closes all closable unpinned tabs in `groupId` except `keepViewId`.
   * @ko 지정한 그룹에서 `keepViewId`와 고정된 탭을 제외한 나머지 닫기 가능한 모든 탭을 닫습니다.
   */
  closeOtherViews: (groupId: string, keepViewId: string) => void;

  /**
   * Closes all closable unpinned tabs positioned to the right of `pivotViewId` in `groupId`.
   * @ko 지정한 그룹에서 `pivotViewId` 우측에 위치한 닫기 가능한 탭들을 모두 닫습니다.
   */
  closeViewsToRight: (groupId: string, pivotViewId: string) => void;

  /**
   * Closes all closable tabs in `groupId` that are not marked `dirty`.
   * @ko 지정한 그룹에서 미저장(`dirty`) 상태가 아닌 저장 완료된 탭들을 모두 닫습니다.
   */
  closeSavedViews: (groupId: string) => void;

  /**
   * Closes all closable unpinned tabs in `groupId`.
   * @ko 지정한 그룹 내의 닫기 가능한 모든 탭을 닫습니다.
   */
  closeAllViews: (groupId: string) => void;

  /**
   * Brings an open view tab to the foreground and focuses its host group.
   * @ko 열려 있는 뷰 탭을 전면 활성화하고 호스트 그룹으로 포커스를 이동합니다.
   */
  activateView: (viewId: string) => void;

  /**
   * Splits `groupId` along `direction` (`'horizontal'` = right, `'vertical'` = down), moving or duplicating its active tab.
   * @ko 지정한 그룹을 가로(`'horizontal'`) 또는 세로(`'vertical'`) 방향으로 분할합니다.
   */
  splitGroup: (groupId: string, direction: LayoutOrientation) => void;

  /**
   * Moves and docks `viewId` into `targetGroupId` at the specified directional `zone`.
   * @ko 특정 뷰를 대상 그룹(`targetGroupId`)의 지정된 도킹 영역(`zone`)으로 이동·분할 도킹합니다.
   */
  dockViewToGroup: (viewId: string, targetGroupId: string, zone: DockZone) => void;

  /**
   * Docks `viewId` as a new outermost split panel along an edge of the root grid.
   * @ko 특정 뷰를 루트 그리드 최외곽 가장자리(`'left'`, `'right'`, `'top'`, `'bottom'`) 분할 영역으로 도킹합니다.
   */
  dockViewToRootEdge: (viewId: string, zone: Exclude<DockZone, 'center'>) => void;

  /**
   * Docks `viewId` into a named peripheral tool-window `EdgeSlot`.
   * @ko 특정 뷰를 지정한 외곽 사이드바/하단 슬롯(`EdgeSlot`) 그룹으로 도킹합니다.
   */
  dockViewToEdge: (viewId: string, slot: EdgeSlot) => void;

  /**
   * Detaches a single view tab into a Zero-Unmount floating window at optional `rect` coordinates.
   * @ko 단일 뷰 탭을 그리드에서 분리하여 지정 좌표(`rect`)의 Zero-Unmount 플로팅 창으로 띄웁니다.
   */
  floatView: (viewId: string, rect?: Partial<Rect>) => void;

  /**
   * Detaches all tabs of a docked `groupId` together into a multi-tab Zero-Unmount floating window.
   * @ko 지정한 도킹 그룹의 모든 탭을 하나의 다중 탭 Zero-Unmount 플로팅 창으로 분리합니다.
   */
  floatGroup: (groupId: string, rect?: Partial<Rect>) => void;

  /**
   * Re-docks all views of a floating window back into `preferredGroupId` or an appropriate grid group.
   * @ko 플로팅 창의 모든 탭을 지정한 선호 그룹(`preferredGroupId`) 또는 적절한 그리드 그룹으로 재도킹합니다.
   */
  redockFloatingGroup: (floatingId: string, preferredGroupId?: string) => void;

  /**
   * Toggles title-bar roll-up collapse state on a floating window.
   * @ko 플로팅 창의 헤더 바 접기/펼치기(Roll-up) 상태를 토글합니다.
   */
  toggleFloatingCollapse: (floatingId: string) => void;

  /**
   * Toggles full-workbench maximize/restore state on a floating window.
   * @ko 플로팅 창의 최대화/이전 크기 복원 상태를 토글합니다.
   */
  toggleFloatingMaximize: (floatingId: string) => void;

  /**
   * Detaches a view into a native OS browser pop-out window via `window.open` React Portal.
   * @ko 특정 뷰를 별도 OS 네이티브 브라우저 팝아웃 창(`window.open` 포털)으로 분리합니다.
   */
  popoutView: (viewId: string, rect?: Partial<Rect>) => void;

  /**
   * Detaches an entire group's tabs into a multi-tab native OS browser pop-out window.
   * @ko 그룹 전체의 모든 탭을 다중 탭 OS 네이티브 브라우저 팝아웃 창으로 분리합니다.
   */
  popoutGroup: (groupId: string, rect?: Partial<Rect>) => void;

  /**
   * Returns all view IDs currently hosted inside open native pop-out windows.
   * @ko 현재 별도 OS 브라우저 팝아웃 창에 분리되어 열려 있는 모든 뷰 ID 목록을 반환합니다.
   */
  getPopoutViewIds: () => string[];

  /**
   * Docks a popped-out view (or its entire pop-out window) back into the main workbench grid.
   * @ko 팝아웃 창에 분리된 뷰(또는 팝아웃 창 전체 탭)를 메인 워크벤치 그리드로 다시 도킹합니다.
   */
  dockBackPopoutView: (
    viewId: string,
    preferredGroupId?: string,
    singleTabOnly?: boolean
  ) => void;

  /**
   * Updates per-group chromeless header visibility (`showHeader`) or drop/close lock (`locked`) flags.
   * @ko 특정 그룹의 헤더 표시 여부(`showHeader`) 또는 잠금 상태(`locked`) 옵션을 변경합니다.
   */
  setGroupOptions: (
    groupId: string,
    options: { showHeader?: boolean; locked?: boolean }
  ) => void;

  /**
   * Moves keyboard/active focus spatially to the nearest visible docked group in `direction`.
   * @ko 현재 활성 그룹 기준으로 지정한 방향(`'left'`, `'right'`, `'up'`, `'down'`)의 인접 그룹으로 포커스를 이동합니다.
   */
  focusAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') => boolean;

  /**
   * Moves the currently active tab into the nearest visible adjacent group in `direction`.
   * @ko 현재 활성 탭을 지정한 방향의 인접 그룹으로 즉시 이동시킵니다.
   */
  moveActiveViewToAdjacentGroup: (direction: 'left' | 'right' | 'up' | 'down') => boolean;

  /**
   * Swaps the hosted tab lists and active tabs between two docked groups in place.
   * @ko 두 도킹 그룹의 위치(보유 탭 목록 및 활성 탭)를 서로 맞바꿉니다.
   */
  swapGroups: (sourceGroupId: string, targetGroupId: string) => void;

  /**
   * Toggles the collapsed/expanded state of a docked group.
   * @ko 지정한 도킹 그룹의 접힘/펼침 상태를 토글합니다.
   */
  toggleGroupCollapse: (groupId: string) => void;

  /**
   * Toggles visibility of the tool panel bound to the specified peripheral `EdgeSlot`.
   * @ko 지정한 외곽 `EdgeSlot` 패널의 열림/닫힘 상태를 토글합니다.
   */
  toggleEdgeSlot: (slot: EdgeSlot) => void;

  /**
   * Switches an `EdgeSlot` between pinned grid docking and Slide-Over Drawer overlay mode.
   * @ko 지정한 `EdgeSlot`의 동작 모드를 그리드 고정 도킹과 슬라이드 오버(Slide-Over) 드로어 모드 사이에서 전환합니다.
   */
  toggleEdgeSlotDrawer: (slot: EdgeSlot) => void;

  /**
   * Returns `true` if the specified `EdgeSlot` is currently configured as a Slide-Over Drawer.
   * @ko 지정한 `EdgeSlot`이 현재 슬라이드 오버 드로어 모드로 설정되어 있는지 여부를 반환합니다.
   */
  isEdgeSlotDrawer: (slot: EdgeSlot) => boolean;

  /**
   * Toggles collapse/expand of the entire left sidebar tool column.
   * @ko 좌측 사이드바 컬럼 전체의 접힘/펼침 상태를 토글합니다.
   */
  toggleLeftColumn: () => void;

  /**
   * Toggles collapse/expand of the entire right sidebar tool column.
   * @ko 우측 사이드바 컬럼 전체의 접힘/펼침 상태를 토글합니다.
   */
  toggleRightColumn: () => void;

  /**
   * Toggles Zen Mode maximization on `groupId` (defaults to the currently active group).
   * @ko 지정한 그룹(생략 시 현재 활성 그룹)의 전체 최대화(Zen Mode) 및 복원을 토글합니다.
   */
  toggleMaximizeGroup: (groupId?: string) => void;

  /**
   * Distributes sizes equally among all visible non-fixed children of `splitId`.
   * @ko 지정한 분할 컨테이너(`splitId`) 내 자식 노드들의 크기 비율을 균등하게 재분배합니다.
   */
  equalizeSplit: (splitId: string) => void;

  /**
   * Resets the workbench layout back to `defaultLayout` and clears persisted snapshot overrides.
   * @ko 워크벤치 레이아웃을 초기 `defaultLayout` 상태로 복원합니다.
   */
  resetLayout: () => void;

  /**
   * Switches the active workbench theme by ID.
   * @ko 지정한 테마 ID로 워크벤치 활성 테마를 변경합니다.
   */
  setTheme: (themeId: string) => void;

  /**
   * Changes the active UI locale (`'ko'` or `'en'`) at runtime.
   * @ko 워크벤치 UI 표시 언어(`'ko'` 또는 `'en'`)를 런타임에 변경합니다.
   */
  setLocale: (locale: RedDokiaLocale) => void;

  /**
   * Returns the currently active UI locale code.
   * @ko 현재 적용된 워크벤치 UI 언어 로케일 코드를 반환합니다.
   */
  getLocale: () => RedDokiaLocale;

  /**
   * Opens the interactive Command Palette modal (`Ctrl/Cmd+K`).
   * @ko 커맨드 팔레트 모달(`Ctrl/Cmd+K`)을 엽니다.
   */
  openCommandPalette: () => void;

  /**
   * Serializes the current layout state into a versioned JSON snapshot string.
   * @ko 현재 워크벤치 레이아웃 상태를 버전 정보가 포함된 JSON 스냅샷 문자열로 직렬화하여 반환합니다.
   */
  exportLayoutJson: () => string;

  /**
   * Restores the workbench layout from a serialized JSON snapshot string; returns `true` if valid and applied.
   * @ko 직렬화된 JSON 스냅샷 문자열로부터 레이아웃을 복원하며, 성공 여부를 `boolean`으로 반환합니다.
   */
  importLayoutJson: (json: string) => boolean;

  /**
   * Returns a read-only snapshot of the current `RedDokiaLayoutState`.
   * @ko 현재 워크벤치의 `RedDokiaLayoutState` 상태 객체를 반환합니다.
   */
  getLayoutState: () => RedDokiaLayoutState;

  /**
   * Reverts the layout to the previous structural snapshot on the undo stack; returns `true` when applied.
   * @ko 레이아웃을 이전 히스토리 상태로 실행 취소(Undo)하며, 적용 여부를 반환합니다.
   */
  undoLayout: () => boolean;

  /**
   * Re-applies the next structural layout snapshot from the redo stack; returns `true` when applied.
   * @ko 실행 취소된 레이아웃을 다시 실행(Redo)하며, 적용 여부를 반환합니다.
   */
  redoLayout: () => boolean;

  /**
   * Returns `true` if at least one layout undo step is available.
   * @ko 실행 취소(Undo) 가능한 이전 레이아웃 히스토리가 존재하는지 여부를 반환합니다.
   */
  canUndoLayout: () => boolean;

  /**
   * Alias of `canUndoLayout()`.
   * @ko `canUndoLayout()`의 단축 별칭입니다.
   */
  canUndo: () => boolean;

  /**
   * Returns `true` if at least one layout redo step is available.
   * @ko 다시 실행(Redo) 가능한 레이아웃 히스토리가 존재하는지 여부를 반환합니다.
   */
  canRedoLayout: () => boolean;

  /**
   * Alias of `canRedoLayout()`.
   * @ko `canRedoLayout()`의 단축 별칭입니다.
   */
  canRedo: () => boolean;

  /**
   * Splits the currently active group along `direction` (`'horizontal'` or `'vertical'`).
   * @ko 현재 포커스된 활성 그룹을 지정한 방향(`'horizontal'` 또는 `'vertical'`)으로 분할합니다.
   */
  splitActiveGroup: (direction: LayoutOrientation, newViewId?: string) => void;

  /**
   * Toggles the drop/close lock flag on `groupId` (defaults to the active group).
   * @ko 지정한 그룹(생략 시 활성 그룹)의 잠금(`locked`) 상태를 토글합니다.
   */
  toggleGroupLock: (groupId?: string) => void;

  /**
   * Re-docks a single view from a floating window back into the main grid.
   * @ko 플로팅 창 내의 특정 뷰 하나를 메인 그리드로 다시 도킹합니다.
   */
  redockFloatingView: (viewId: string, preferredGroupId?: string) => void;

  /**
   * Alias of `toggleFloatingCollapse`.
   * @ko `toggleFloatingCollapse`의 별칭입니다.
   */
  toggleFloatingMinimize: (floatingId: string) => void;

  /**
   * Alias of `closeAllViews`.
   * @ko `closeAllViews`의 별칭입니다.
   */
  closeAllViewsInGroup: (groupId?: string) => void;

  /**
   * Cycles keyboard focus to the next (or previous when `reverse` is `true`) visible docked group.
   * @ko 다음(또는 `reverse: true`일 때 이전) 가시 도킹 그룹으로 포커스를 순환 이동합니다.
   */
  focusNextGroup: (reverse?: boolean) => void;

  /**
   * Focuses the most recently used (MRU) view tab.
   * @ko 최근 사용한(MRU) 이전 뷰 탭으로 포커스를 전환합니다.
   */
  focusLastRecentView: () => void;

  /**
   * Alias of `getLayoutState()`.
   * @ko `getLayoutState()`의 단축 별칭입니다.
   */
  getState: () => RedDokiaLayoutState;
}

/**
 * Props injected into every view component (`spec.component`, `spec.render`, or `renderView`).
 * @ko 각 뷰 컴포넌트(`spec.component`, `spec.render` 또는 `renderView`)가 렌더링될 때 주입받는 컨텍스트 Props입니다.
 */
export interface RedDokiaViewRenderProps<TParams = Record<string, any>> {
  /**
   * Unique ID of the rendered view instance.
   * @ko 현재 렌더링되는 뷰 인스턴스의 고유 ID.
   */
  viewId: string;

  /**
   * Resolved `RedDokiaViewSpec` metadata merged with any runtime patches.
   * @ko 런타임 메타데이터 패치가 병합된 최종 `RedDokiaViewSpec` 명세 객체.
   */
  viewSpec?: RedDokiaViewSpec<TParams>;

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
  isActive: boolean;

  /**
   * Whether this view is currently visible in a docked, drawer, floating, or pop-out host.
   * @ko 현재 이 뷰가 도킹, 드로어, 플로팅 또는 팝아웃 영역에서 화면에 표시 중인지 여부.
   */
  visible?: boolean;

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
  geometry: SolvedGeometry;

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;
}

/**
 * Props passed to the `renderEmptyCenter` slot when the persistent center document area has zero open tabs.
 * @ko 중앙 문서 영역에 열린 탭이 하나도 없을 때 `renderEmptyCenter` 커스텀 슬롯에 전달되는 Props입니다.
 */
export interface RedDokiaEmptyCenterRenderProps {
  /**
   * Imperative workbench controller for opening new views or triggering actions from the empty state.
   * @ko 빈 화면에서 새 뷰 열기 등의 액션을 수행할 수 있는 워크벤치 컨트롤러.
   */
  controller: RedDokiaController;
}

/**
 * Custom menu item appended to the right-click tab context menu via `getTabContextMenuItems`.
 * @ko `getTabContextMenuItems` 콜백을 통해 탭 우클릭 컨텍스트 메뉴에 추가할 커스텀 항목 인터페이스입니다.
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
   * Optional leading icon for the menu item.
   * @ko 항목 좌측에 표시할 선택적 아이콘.
   */
  icon?: string | React.ReactNode | React.ComponentType<{ className?: string }>;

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
   * Callback executed when the user clicks this menu item.
   * @ko 메뉴 항목 클릭 시 실행할 콜백 함수.
   */
  action: () => void;
}

/**
 * Context passed to `getTabContextMenuItems` when building custom right-click actions for a tab.
 * @ko 탭 우클릭 시 `getTabContextMenuItems` 콜백에 전달되는 대상 탭 및 그룹 컨텍스트 정보입니다.
 */
export interface RedDokiaTabContextMenuProps {
  /**
   * ID of the right-clicked tab view.
   * @ko 우클릭이 발생한 탭의 뷰 ID.
   */
  viewId: string;

  /**
   * Resolved specification of the right-clicked view.
   * @ko 우클릭된 뷰의 `RedDokiaViewSpec` 명세 정보.
   */
  viewSpec?: RedDokiaViewSpec;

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
}

/**
 * Context passed to `renderGroupHeaderActions` for injecting custom toolbar buttons on the right side of a group tab bar.
 * @ko 그룹 탭 바 우측 영역에 커스텀 액션 버튼을 렌더링하는 `renderGroupHeaderActions` 콜백의 컨텍스트 Props입니다.
 */
export interface RedDokiaGroupHeaderRenderProps {
  /**
   * ID of the group being rendered.
   * @ko 현재 렌더링되는 그룹의 ID.
   */
  groupId?: string;

  /**
   * Normalized `GroupNode` of the group header being rendered.
   * @ko 현재 헤더가 렌더링되는 대상 `GroupNode` 객체.
   */
  group: GroupNode;

  /**
   * Active view ID in this group, or `null` if the group is empty.
   * @ko 이 그룹의 현재 활성 뷰 ID (비어 있으면 `null`).
   */
  activeViewId: string | null;

  /**
   * Resolved `RedDokiaViewSpec` of the active tab in this group, if any.
   * @ko 현재 활성 탭의 `RedDokiaViewSpec` 명세 객체.
   */
  activeViewSpec?: RedDokiaViewSpec;

  /**
   * Whether this group currently has focus.
   * @ko 이 그룹이 현재 포커스된 상태인지 여부.
   */
  focused?: boolean;

  /**
   * Whether this group is currently maximized (Zen Mode).
   * @ko 이 그룹이 현재 최대화(Zen Mode)된 상태인지 여부.
   */
  maximized?: boolean;

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;
}

/**
 * Alias for {@link RedDokiaGroupHeaderRenderProps}.
 * @ko {@link RedDokiaGroupHeaderRenderProps}의 별칭 타입입니다.
 */
export type RedDokiaGroupHeaderActionsProps = RedDokiaGroupHeaderRenderProps;

/**
 * Context passed to `renderTab` for wrapping or replacing individual tab pills inside group headers.
 * @ko `renderTab` 콜백을 통해 개별 탭 UI를 감싸거나 커스텀 렌더링할 때 전달되는 Props입니다.
 */
export interface RedDokiaTabRenderProps {
  /**
   * ID of the view represented by this tab.
   * @ko 이 탭이 나타내는 뷰 ID.
   */
  viewId: string;

  /**
   * Resolved `RedDokiaViewSpec` metadata for this tab.
   * @ko 이 탭에 대응하는 `RedDokiaViewSpec` 명세 객체.
   */
  viewSpec?: RedDokiaViewSpec;

  /**
   * Alias of `viewSpec` for convenience.
   * @ko `viewSpec`의 편의 별칭.
   */
  view?: RedDokiaViewSpec;

  /**
   * Host docked `GroupNode` when rendered in the main grid (`undefined` in floating headers).
   * @ko 도킹 그리드 그룹 헤더에서 렌더링될 때의 호스트 `GroupNode` 객체.
   */
  group?: GroupNode;

  /**
   * ID of the docked or floating group hosting this tab.
   * @ko 이 탭을 호스팅하는 도킹 또는 플로팅 그룹 ID.
   */
  groupId: string;

  /**
   * Whether this tab is currently active in its group.
   * @ko 그룹 내에서 현재 선택된 활성 탭인지 여부.
   */
  isActive: boolean;

  /**
   * Alias of `isActive`.
   * @ko `isActive`의 별칭.
   */
  active?: boolean;

  /**
   * Whether the group hosting this tab is focused.
   * @ko 이 탭이 속한 그룹이 포커스된 상태인지 여부.
   */
  focused?: boolean;

  /**
   * Whether this tab is currently in transient italic preview mode.
   * @ko 이 탭이 현재 임시 프리뷰 모드 상태인지 여부.
   */
  isPreview: boolean;

  /**
   * Whether inline title renaming is currently active on this tab.
   * @ko 현재 이 탭에서 인라인 제목 변경 입력창이 활성화되어 있는지 여부.
   */
  isRenaming: boolean;

  /**
   * Pre-built default RedDokia tab element (can be wrapped or returned as-is).
   * @ko RedDokia가 기본 생성한 탭 React 엘리먼트 (래핑하거나 조건부로 그대로 반환 가능).
   */
  defaultTab: React.ReactNode;

  /**
   * Enters inline title-renaming mode for this tab.
   * @ko 이 탭의 인라인 이름 변경 모드를 시작하는 헬퍼 함수.
   */
  startRename: () => void;

  /**
   * Activates this tab in its group.
   * @ko 이 탭을 활성화하는 헬퍼 함수.
   */
  activate?: () => void;

  /**
   * Requests closing this tab (honoring `onBeforeCloseView`).
   * @ko 이 탭 닫기를 요청하는 헬퍼 함수 (`onBeforeCloseView` 가드 준수).
   */
  close: () => void;

  /**
   * Toggles the pinned state of this tab.
   * @ko 이 탭의 고정(Pin) 상태를 토글하는 헬퍼 함수.
   */
  togglePin: () => void;

  /**
   * Imperative workbench controller instance.
   * @ko 워크벤치 명령형 컨트롤러 인스턴스.
   */
  controller: RedDokiaController;
}

/**
 * Viewport threshold policy for automatically collapsing and restoring peripheral panels on narrow screens.
 * @ko 뷰포트 크기가 좁아질 때 주변부 사이드바·하단 패널을 자동으로 접고 넓어질 때 복원하는 반응형 정책 설정입니다.
 */
export interface ResponsiveCollapsePolicy {
  /**
   * Enables or disables automatic responsive panel collapsing (`true` by default when policy object is supplied).
   * @ko 반응형 패널 자동 접기 활성화 여부 (기본값 `true`).
   */
  enabled?: boolean;

  /**
   * Container width threshold in pixels below which the right sidebar auto-collapses.
   * @ko 우측 사이드바가 자동으로 접히는 컨테이너 가로 너비 임계값 (px).
   */
  rightCollapseWidth?: number;

  /**
   * Container width threshold in pixels below which the left sidebar auto-collapses.
   * @ko 좌측 사이드바가 자동으로 접히는 컨테이너 가로 너비 임계값 (px).
   */
  leftCollapseWidth?: number;

  /**
   * Container height threshold in pixels below which the bottom panel auto-collapses.
   * @ko 하단 패널이 자동으로 접히는 컨테이너 세로 높이 임계값 (px).
   */
  bottomCollapseHeight?: number;

  /**
   * Dead-band margin in pixels added when expanding to prevent layout thrashing near a threshold boundary.
   * @ko 임계값 경계 부근에서의 깜빡임(진동)을 방지하기 위해 자동 복원 시 추가하는 히스테리시스 여유 폭 (px).
   */
  hysteresisPx?: number;
}

/**
 * Props accepted by the top-level `<RedDokia />` component.
 * @ko 최상위 `<RedDokia />` 올인원 워크벤치 컴포넌트에 전달하는 Props 인터페이스입니다.
 */
export interface RedDokiaProps {
  /**
   * Collection of view specifications available in the workbench (array or ID-keyed record).
   * @ko 워크벤치에 등록할 뷰 명세 목록 (배열 또는 뷰 ID를 키로 하는 레코드 객체).
   */
  views: RedDokiaViewSpec[] | Record<string, RedDokiaViewSpec>;

  /**
   *Initial declarative layout tree schema used on first mount and when `resetLayout()` is invoked.
   * @ko 최초 마운트 시점 및 `resetLayout()` 초기화 시 기준이 되는 기본 레이아웃 트리 스키마.
   */
  defaultLayout?: RedDokiaLayoutSchema;

  /**
   * Optional CSS class name appended to `.reddokia-root`.
   * @ko 루트 `.reddokia-root` 컨테이너에 추가할 선택적 CSS 클래스 이름.
   */
  className?: string;

  /**
   * Optional inline style object applied to `.reddokia-root`.
   * @ko 루트 `.reddokia-root` 컨테이너에 적용할 선택적 인라인 스타일 객체.
   */
  style?: React.CSSProperties;

  /**
   * Invoked once the workbench mounts with the imperative {@link RedDokiaController} handle.
   * @ko 워크벤치 마운트 완료 시 명령형 {@link RedDokiaController} 인스턴스를 전달하는 콜백.
   */
  onReady?: (controller: RedDokiaController) => void;

  /**
   * Fallback/global view body renderer invoked when an individual `RedDokiaViewSpec` does not define `component` or `render`.
   * @ko 개별 `RedDokiaViewSpec`에 `component`나 `render`가 없을 때 호출되는 전역 폴백 뷰 렌더러.
   */
  renderView?: (props: RedDokiaViewRenderProps) => React.ReactNode;

  /**
   * Custom renderer for customizing or wrapping individual tab pills in group headers.
   * @ko 그룹 헤더의 개별 탭 요소를 커스텀 렌더링하거나 래핑하는 콜백.
   */
  renderTab?: (props: RedDokiaTabRenderProps) => React.ReactNode;

  /**
   * Notified whenever a user renames a tab title inline.
   * @ko 사용자가 탭 제목을 인라인으로 변경 완료했을 때 호출되는 이벤트 콜백.
   */
  onRenameView?: (viewId: string, newTitle: string) => void;

  /**
   * Custom empty-state renderer displayed inside the center document root group when all tabs are closed.
   * @ko 중앙 문서 루트 그룹의 모든 탭이 닫혔을 때 표시할 커스텀 빈 화면 렌더러.
   */
  renderEmptyCenter?: (props: RedDokiaEmptyCenterRenderProps) => React.ReactNode;

  /**
   * Custom action slot rendered on the right side of each group's tab header bar.
   * @ko 각 그룹 탭 헤더 바 우측에 추가 액션 요소를 렌더링하는 슬롯 콜백.
   */
  renderGroupHeaderActions?: (props: RedDokiaGroupHeaderRenderProps) => React.ReactNode;

  /**
   * Custom slot rendered at the far right of the top workbench toolbar.
   * @ko 상단 워크벤치 툴바(TopBar) 우측 끝에 커스텀 UI를 렌더링하는 슬롯 콜백.
   */
  renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;

  /**
   * Custom slot rendered at the far right of the bottom status bar.
   * @ko 하단 상태 표시줄(StatusBar) 우측 끝에 커스텀 UI를 렌더링하는 슬롯 콜백.
   */
  renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;

  /**
   * Supplies additional custom menu items to append to a tab's right-click context menu.
   * @ko 탭 우클릭 컨텍스트 메뉴에 추가할 커스텀 메뉴 항목 배열을 반환하는 콜백.
   */
  getTabContextMenuItems?: (
    props: RedDokiaTabContextMenuProps
  ) => RedDokiaTabContextMenuItem[];

  /**
   * Synchronous or asynchronous guard invoked before a view closes; return `false` (or `Promise<false>`) to cancel closing.
   * @ko 탭이 닫히기 직전 호출되는 동기/비동기 가드 콜백 (`false` 또는 `Promise<false>` 반환 시 닫기 취소).
   */
  onBeforeCloseView?: (
    viewId: string,
    viewSpec?: RedDokiaViewSpec
  ) => boolean | void | Promise<boolean>;

  /**
   * Additional or replacement theme dictionary or array merged with `REDDOKIA_THEMES`.
   * @ko 기본 `REDDOKIA_THEMES`와 병합할 커스텀 테마 레지스트리 맵 또는 배열.
   */
  themes?: Record<string, RedDokiaTheme> | RedDokiaTheme[];

  /**
   * Design-token overrides applied on top of whichever theme is currently active.
   * @ko 현재 활성 테마 위에 즉석으로 덮어쓸 디자인 토큰 부분 오버라이드 객체.
   */
  customTheme?: Partial<RedDokiaTheme>;

  /**
   * Initial theme ID (`'dark'` by default).
   * @ko 초기 적용할 기본 테마 ID (기본값 `'dark'`).
   */
  defaultThemeId?: string;

  /**
   * Group ID that receives initial focus on mount.
   * @ko 마운트 시 초기 포커스를 부여할 활성 그룹 ID.
   */
  defaultActiveGroupId?: string;

  /**
   * Application title displayed in the top workbench bar.
   * @ko 상단 워크벤치 바에 표시할 애플리케이션 타이틀 텍스트.
   */
  title?: string;

  /**
   * Short brand/logo badge text shown at the leading edge of the top bar.
   * @ko 상단 바 좌측 로고 배지에 표시할 짧은 텍스트.
   */
  logoText?: string;

  /**
   * Controls visibility of the top workbench menu/command bar (`true` by default).
   * @ko 상단 툴바(TopBar) 표시 여부 (기본값 `true`).
   */
  showTopBar?: boolean;

  /**
   * Master visibility toggle for both left and right peripheral edge stripe bars (`true` by default).
   * @ko 좌·우 외곽 엣지 스트라이프 바 전체 표시 여부 (기본값 `true`).
   */
  showEdgeBars?: boolean;

  /**
   * Overrides visibility of the left peripheral edge bar individually.
   * @ko 좌측 외곽 엣지 바의 개별 표시 여부 오버라이드.
   */
  showLeftEdgeBar?: boolean;

  /**
   * Overrides visibility of the right peripheral edge bar individually.
   * @ko 우측 외곽 엣지 바의 개별 표시 여부 오버라이드.
   */
  showRightEdgeBar?: boolean;

  /**
   * Controls visibility of the bottom workbench status bar (`true` by default).
   * @ko 하단 상태 표시줄(StatusBar) 표시 여부 (기본값 `true`).
   */
  showStatusBar?: boolean;

  /**
   * Enables built-in keyboard shortcuts for command palette, undo/redo, focus navigation, and Zen mode (`true` by default).
   * @ko 커맨드 팔레트, 실행 취소/다시 실행, 그룹 포커스 이동 등 내장 키보드 단축키 활성화 여부 (기본값 `true`).
   */
  enableShortcuts?: boolean;

  /**
   * `localStorage` key used to automatically persist and restore layout snapshots across reloads.
   * @ko 새로고침 간 레이아웃 스냅샷을 자동 저장·복원할 `localStorage` 키 이름.
   */
  storageKey?: string;

  /**
   * Schema version tag paired with `storageKey`; mismatched stored snapshots fall back cleanly to `defaultLayout`.
   * @ko `storageKey`와 함께 검증되는 스키마 버전 값 (버전 불일치 시 안전하게 `defaultLayout`으로 초기화).
   */
  storageVersion?: string | number;

  /**
   * Custom application commands registered into the Command Palette (`Ctrl/Cmd+K`).
   * @ko 커맨드 팔레트(`Ctrl/Cmd+K`)에 추가 등록할 사용자 정의 명령어 목록.
   */
  commands?: RedDokiaCommandItem[];

  /**
   * Switchable workspace layout presets exposed in the TopBar Layout menu and Command Palette.
   * @ko 상단 Layout 메뉴 및 커맨드 팔레트에서 선택 가능한 레이아웃 프리셋 목록.
   */
  presets?: RedDokiaLayoutPreset[];

  /**
   * Fired whenever the workbench layout state changes.
   * @ko 워크벤치 레이아웃 상태가 변경될 때마다 호출되는 콜백.
   */
  onLayoutChange?: (state: RedDokiaLayoutState) => void;

  /**
   * Fired whenever any visible view's solved pixel dimensions change.
   * @ko 화면에 표시 중인 뷰의 픽셀 크기가 변경될 때 호출되는 리사이즈 콜백.
   */
  onViewResize?: (event: RedDokiaResizeEvent) => void;

  /**
   * Enables automatic responsive sidebar/bottom collapse (`false` to disable, or a custom {@link ResponsiveCollapsePolicy}).
   * @ko 뷰포트 크기에 따른 주변 패널 자동 접기 설정 (`boolean` 또는 세부 {@link ResponsiveCollapsePolicy} 객체).
   */
  responsiveCollapse?: boolean | ResponsiveCollapsePolicy;

  /**
   * Initial `EdgeSlot` list or map that should open as Slide-Over Drawers instead of pinned grid panels.
   * @ko 초기부터 그리드 고정 대신 슬라이드 오버(Slide-Over) 드로어 모드로 동작할 `EdgeSlot` 배열 또는 맵.
   */
  edgeDrawerSlots?: EdgeSlot[] | Partial<Record<EdgeSlot, boolean>>;

  /**
   * Shows or hides built-in quick-split, float, and maximize buttons on group headers (`false` by default).
   * @ko 그룹 탭 헤더 우측의 기본 분할·플로팅·최대화 빠른 액션 버튼 표시 여부 (기본값 `false`).
   */
  showGroupHeaderActions?: boolean;

  /**
   * Active UI language locale (`'en'` or `'ko'`, `'en'` by default).
   * @ko 워크벤치 UI 언어 로케일 설정 (`'en'` 또는 `'ko'`, 기본값 `'en'`).
   */
  locale?: RedDokiaLocale;

  /**
   * Partial dictionary overriding specific UI strings in the active locale.
   * @ko 현재 선택된 로케일의 특정 UI 문구만 부분적으로 덮어쓰는 커스텀 문자열 객체.
   */
  localeStrings?: Partial<RedDokiaLocaleStrings>;

  /**
   * Optional factory invoked when splitting a single-tab group so the host can spawn a duplicate view instance in the new pane.
   * @ko 단일 탭 그룹을 분할할 때 새 분할 영역에 복제 뷰 인스턴스를 생성하여 열 수 있도록 지원하는 팩토리 콜백.
   */
  onDuplicateView?: (
    sourceViewId: string,
    groupId: string,
    direction: LayoutOrientation
  ) => string | RedDokiaViewSpec | null | undefined;

  /**
   * Lowercase event callback alias for `onReady` (Svelte 5 / HTML convention).
   * @ko `onReady`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onready?: (controller: RedDokiaController) => void;

  /**
   * Lowercase event callback alias for `onLayoutChange` (Svelte 5 / HTML convention).
   * @ko `onLayoutChange`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onlayoutchange?: (state: RedDokiaLayoutState) => void;

  /**
   * Lowercase event callback alias for `onViewResize` (Svelte 5 / HTML convention).
   * @ko `onViewResize`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onviewresize?: (event: RedDokiaResizeEvent) => void;

  /**
   * Lowercase event callback alias for `onRenameView` (Svelte 5 / HTML convention).
   * @ko `onRenameView`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onrenameview?: (viewId: string, newTitle: string) => void;

  /**
   * Lowercase event callback alias for `onBeforeCloseView` (Svelte 5 / HTML convention).
   * @ko `onBeforeCloseView`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onbeforecloseview?: (
    viewId: string,
    viewSpec?: RedDokiaViewSpec
  ) => boolean | void | Promise<boolean>;
}

/**
 * Union of supported icon inputs across React and Vanilla RedDokia engines.
 * @ko React 및 Vanilla RedDokia 엔진에서 지원하는 아이콘 입력 값 유니온 타입입니다.
 */
export type RedDokiaIconValue =
  | string
  | Node
  | ((className: string) => Node | null)
  | React.ReactNode
  | React.ComponentType<{ className?: string }>;

/**
 * Lifecycle object optionally returned by a framework-agnostic view `mount(container, ctx)` callback.
 * @ko 프레임워크 중립 뷰의 `mount(container, ctx)` 콜백이 선택적으로 반환할 수 있는 생명주기 핸들 객체입니다.
 */
export interface RedDokiaViewLifecycle<TParams = Record<string, any>> {
  /**
   * Invoked whenever the view's render props (`width`, `height`, `visible`, `groupId`, `params`, etc.) change.
   * @ko 뷰의 렌더 컨텍스트(`width`, `height`, `visible`, `groupId`, `params` 등)가 변경될 때 호출됩니다.
   */
  update?: (ctx: RedDokiaViewRenderProps<TParams>) => void;

  /**
   * Invoked when the view or workbench instance is permanently destroyed.
   * @ko 뷰 또는 워크벤치 인스턴스가 완전히 파괴될 때 호출되는 정리(cleanup) 콜백입니다.
   */
  unmount?: () => void;
}

/**
 * Backward-compatible alias for {@link RedDokiaViewLifecycle}.
 * @ko {@link RedDokiaViewLifecycle}의 하위 호환 타입 별칭입니다.
 */
export type RedDokiaVanillaViewLifecycle<TParams = Record<string, any>> =
  RedDokiaViewLifecycle<TParams>;

/**
 * Function signature for mounting a framework-agnostic view into its persistent `HTMLElement` host container.
 * @ko 영구 `HTMLElement` 호스트 컨테이너에 프레임워크 중립 뷰를 마운트하는 함수 시그니처입니다.
 */
export type RedDokiaViewMountHandler<TParams = Record<string, any>> = (
  container: HTMLElement,
  context: RedDokiaViewRenderProps<TParams>
) => void | (() => void) | RedDokiaViewLifecycle<TParams>;

/**
 * Framework-agnostic view specification for `createRedDokia` (`reddokia` / `reddokia/vanilla`).
 * @ko `createRedDokia` (`reddokia` / `reddokia/vanilla`)에서 사용하는 프레임워크 중립 뷰 명세 인터페이스입니다.
 */
export type RedDokiaVanillaViewSpec<TParams = Record<string, any>> =
  RedDokiaViewSpec<TParams>;

/**
 * Lifecycle returned by custom DOM slot mount callbacks (`mountTopBarRight`, `mountStatusBarRight`, etc.).
 * @ko 커스텀 DOM 슬롯 마운트 콜백(`mountTopBarRight`, `mountStatusBarRight` 등)이 반환할 수 있는 생명주기 핸들입니다.
 */
export interface RedDokiaDomSlotLifecycle<TContext = RedDokiaController> {
  /**
   * Called when slot context updates.
   * @ko 슬롯 컨텍스트가 갱신될 때 호출됩니다.
   */
  update?: (ctx: TContext) => void;

  /**
   * Called when the slot DOM is torn down.
   * @ko 슬롯 DOM이 해제될 때 호출됩니다.
   */
  unmount?: () => void;
}

/**
 * Function signature for rendering/mounting custom controls on the right side of the top bar.
 * @ko 상단 툴바(TopBar) 우측 영역에 커스텀 DOM 요소를 렌더링/마운트하는 함수 시그니처입니다.
 */
export type RedDokiaTopBarRightMountHandler = (
  container: HTMLElement,
  controller: RedDokiaController
) => void | (() => void) | RedDokiaDomSlotLifecycle<RedDokiaController>;

/**
 * Unified alias for {@link RedDokiaTopBarRightMountHandler}.
 * @ko `renderTopBarRight` 슬롯 핸들러 타입 별칭입니다.
 */
export type RedDokiaTopBarRightHandler = RedDokiaTopBarRightMountHandler;

/**
 * Function signature for rendering/mounting custom indicators on the right side of the status bar.
 * @ko 하단 상태 표시줄(StatusBar) 우측 영역에 커스텀 DOM 요소를 렌더링/마운트하는 함수 시그니처입니다.
 */
export type RedDokiaStatusBarRightMountHandler = (
  container: HTMLElement,
  controller: RedDokiaController
) => void | (() => void) | RedDokiaDomSlotLifecycle<RedDokiaController>;

/**
 * Unified alias for {@link RedDokiaStatusBarRightMountHandler}.
 * @ko `renderStatusBarRight` 슬롯 핸들러 타입 별칭입니다.
 */
export type RedDokiaStatusBarRightHandler = RedDokiaStatusBarRightMountHandler;

/**
 * Function signature for rendering/mounting custom DOM into the empty center document stage.
 * @ko 중앙 문서 영역이 비어 있을 때 커스텀 빈 화면 DOM을 렌더링/마운트하는 함수 시그니처입니다.
 */
export type RedDokiaEmptyCenterMountHandler = (
  container: HTMLElement,
  controller: RedDokiaController
) => void | (() => void) | RedDokiaDomSlotLifecycle<RedDokiaController>;

/**
 * Unified alias for {@link RedDokiaEmptyCenterMountHandler}.
 * @ko `renderEmptyCenter` 슬롯 핸들러 타입 별칭입니다.
 */
export type RedDokiaEmptyCenterHandler = RedDokiaEmptyCenterMountHandler;

/**
 * Function signature for rendering/mounting custom action buttons in each group's header bar.
 * @ko 각 탭 그룹 헤더 우측 액션 영역에 커스텀 DOM 버튼을 렌더링/마운트하는 함수 시그니처입니다.
 */
export type RedDokiaGroupHeaderActionsMountHandler = (
  container: HTMLElement,
  props: RedDokiaGroupHeaderActionsProps
) => void | (() => void) | RedDokiaDomSlotLifecycle<RedDokiaGroupHeaderActionsProps>;

/**
 * Unified alias for {@link RedDokiaGroupHeaderActionsMountHandler}.
 * @ko `renderGroupHeaderActions` 슬롯 핸들러 타입 별칭입니다.
 */
export type RedDokiaGroupHeaderActionsHandler =
  RedDokiaGroupHeaderActionsMountHandler;

/**
 * Function signature for customizing individual tab header DOM elements.
 * @ko 개별 탭 헤더 내부 DOM을 커스터마이징하는 렌더/마운트 함수 시그니처입니다.
 */
export type RedDokiaTabMountHandler = (
  container: HTMLElement,
  props: Omit<RedDokiaTabRenderProps, 'defaultTab'>
) => void | (() => void) | RedDokiaDomSlotLifecycle<Omit<RedDokiaTabRenderProps, 'defaultTab'>>;

/**
 * Unified alias for {@link RedDokiaTabMountHandler}.
 * @ko `renderTab` 슬롯 핸들러 타입 별칭입니다.
 */
export type RedDokiaTabHandler = RedDokiaTabMountHandler;

/**
 * Alias for {@link RedDokiaResizeEvent}.
 * @ko {@link RedDokiaResizeEvent}의 타입 별칭입니다.
 */
export type RedDokiaViewResizeEvent = RedDokiaResizeEvent;

/**
 * Universal options accepted by `RedDokiaEngine`, `createRedDokia(container, options)`, and framework adapters.
 * Supports all workbench features with zero external dependencies.
 * @ko `RedDokiaEngine`, `createRedDokia(container, options)` 및 모든 프레임워크 어댑터에서 공용으로 사용하는 설정 옵션 인터페이스입니다.
 */
export interface RedDokiaOptions
  extends Omit<
    RedDokiaProps,
    | 'renderTab'
    | 'renderEmptyCenter'
    | 'renderGroupHeaderActions'
    | 'renderTopBarRight'
    | 'renderStatusBarRight'
  > {
  /**
   * Unified custom slot handler for the right side of the top bar (`(container, controller) => ...` or `({ controller }) => ...`).
   * @ko 상단 툴바(TopBar) 우측 영역에 커스텀 요소를 렌더링하거나 마운트하는 통합 슬롯 콜백.
   */
  renderTopBarRight?:
    | RedDokiaTopBarRightMountHandler
    | ((props: { controller: RedDokiaController }) => any);

  /**
   * Unified custom slot handler for the right side of the status bar (`(container, controller) => ...` or `({ controller }) => ...`).
   * @ko 하단 상태 표시줄(StatusBar) 우측 영역에 커스텀 요소를 렌더링하거나 마운트하는 통합 슬롯 콜백.
   */
  renderStatusBarRight?:
    | RedDokiaStatusBarRightMountHandler
    | ((props: { controller: RedDokiaController }) => any);

  /**
   * Unified custom slot handler for the empty center document stage (`(container, controller) => ...` or `({ controller }) => ...`).
   * @ko 중앙 문서 영역이 비어 있을 때 커스텀 빈 화면을 렌더링하거나 마운트하는 통합 슬롯 콜백.
   */
  renderEmptyCenter?:
    | RedDokiaEmptyCenterMountHandler
    | ((props: RedDokiaEmptyCenterRenderProps) => any);

  /**
   * Unified custom slot handler for group header actions (`(container, props) => ...` or `(props) => ...`).
   * @ko 각 탭 그룹 헤더 우측 액션 영역에 커스텀 버튼을 렌더링하거나 마운트하는 통합 슬롯 콜백.
   */
  renderGroupHeaderActions?:
    | RedDokiaGroupHeaderActionsMountHandler
    | ((props: RedDokiaGroupHeaderRenderProps) => any);

  /**
   * Unified custom slot handler for individual tab headers (`(container, props) => ...` or `(props) => ...`).
   * @ko 개별 탭 헤더 내부를 커스텀 렌더링하거나 마운트하는 통합 슬롯 콜백.
   */
  renderTab?:
    | RedDokiaTabMountHandler
    | ((props: RedDokiaTabRenderProps) => any);

  /**
   * Optional DOM slot mounter for custom controls on the right side of the top bar (alias of `renderTopBarRight`).
   * @ko 상단 툴바(TopBar) 우측 영역에 커스텀 DOM 요소를 마운트하는 콜백 (`renderTopBarRight` 별칭).
   */
  mountTopBarRight?: RedDokiaTopBarRightMountHandler;

  /**
   * Optional DOM slot mounter for custom indicators on the right side of the status bar (alias of `renderStatusBarRight`).
   * @ko 하단 상태 표시줄(StatusBar) 우측 영역에 커스텀 DOM 요소를 마운트하는 콜백 (`renderStatusBarRight` 별칭).
   */
  mountStatusBarRight?: RedDokiaStatusBarRightMountHandler;

  /**
   * Optional DOM slot mounter for the empty center document stage (alias of `renderEmptyCenter`).
   * @ko 중앙 문서 영역이 비어 있을 때 커스텀 빈 화면 DOM을 마운트하는 콜백 (`renderEmptyCenter` 별칭).
   */
  mountEmptyCenter?: RedDokiaEmptyCenterMountHandler;

  /**
   * Optional DOM slot mounter for custom action buttons in each group's header bar (alias of `renderGroupHeaderActions`).
   * @ko 각 탭 그룹 헤더 우측 액션 영역에 커스텀 DOM 버튼을 마운트하는 콜백 (`renderGroupHeaderActions` 별칭).
   */
  mountGroupHeaderActions?: RedDokiaGroupHeaderActionsMountHandler;

  /**
   * Optional DOM slot mounter for customizing individual tab header elements (alias of `renderTab`).
   * @ko 개별 탭 헤더 내부 DOM을 커스터마이징하는 마운트 콜백 (`renderTab` 별칭).
   */
  mountTab?: RedDokiaTabMountHandler;

  /**
   * Lowercase event callback alias for `onReady` (Svelte 5 / HTML convention).
   * @ko `onReady`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onready?: (controller: RedDokiaController) => void;

  /**
   * Lowercase event callback alias for `onLayoutChange` (Svelte 5 / HTML convention).
   * @ko `onLayoutChange`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onlayoutchange?: (state: RedDokiaLayoutState) => void;

  /**
   * Lowercase event callback alias for `onViewResize` (Svelte 5 / HTML convention).
   * @ko `onViewResize`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onviewresize?: (event: RedDokiaResizeEvent) => void;

  /**
   * Lowercase event callback alias for `onRenameView` (Svelte 5 / HTML convention).
   * @ko `onRenameView`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onrenameview?: (viewId: string, newTitle: string) => void;

  /**
   * Lowercase event callback alias for `onBeforeCloseView` (Svelte 5 / HTML convention).
   * @ko `onBeforeCloseView`의 소문자 이벤트 콜백 별칭 (Svelte 5 및 표준 HTML 이벤트 컨벤션 호환).
   */
  onbeforecloseview?: (
    viewId: string,
    viewSpec?: RedDokiaViewSpec
  ) => boolean | void | Promise<boolean>;
}

/**
 * Backward-compatible alias for {@link RedDokiaOptions}.
 * @ko {@link RedDokiaOptions}의 하위 호환 타입 별칭입니다.
 */
export type RedDokiaVanillaOptions = RedDokiaOptions;

/**
 * Options accepted by `createRedDokiaGrid(container, options)`.
 * Configures a pure dockable split-grid container with outer workbench chrome hidden by default.
 * @ko `createRedDokiaGrid(container, options)` 팩토리 함수에 전달되는 순수 그리드 전용 설정 옵션입니다.
 */
export type RedDokiaGridOptions = Omit<
  RedDokiaOptions,
  'showTopBar' | 'showEdgeBars' | 'showStatusBar'
> & {
  /**
   * Whether to show the top bar (`false` by default in `createRedDokiaGrid`).
   * @ko 상단 툴바 표시 여부 (`createRedDokiaGrid`에서는 기본값 `false`).
   */
  showTopBar?: boolean;
  /**
   * Whether to show the edge bars (`false` by default in `createRedDokiaGrid`).
   * @ko 좌·우 엣지 바 표시 여부 (`createRedDokiaGrid`에서는 기본값 `false`).
   */
  showEdgeBars?: boolean;
  /**
   * Whether to show the status bar (`false` by default in `createRedDokiaGrid`).
   * @ko 하단 상태 표시줄 표시 여부 (`createRedDokiaGrid`에서는 기본값 `false`).
   */
  showStatusBar?: boolean;
};

/**
 * Backward-compatible alias for {@link RedDokiaGridOptions}.
 * @ko {@link RedDokiaGridOptions}의 하위 호환 타입 별칭입니다.
 */
export type RedDokiaVanillaGridOptions = RedDokiaGridOptions;

/**
 * Active RedDokia workbench instance returned by `createRedDokia` and `createRedDokiaGrid`.
 * Directly exposes all {@link RedDokiaController} methods (`openView`, `closeView`, etc.) as well as `.controller`.
 * @ko `createRedDokia` 및 `createRedDokiaGrid` 호출 시 반환되는 활성 워크벤치 인스턴스 핸들입니다. 모든 {@link RedDokiaController} 메서드를 직접 호출할 수 있으며 `.controller` 참조도 함께 제공합니다.
 */
export interface RedDokiaInstance extends RedDokiaController {
  /**
   * Imperative controller API for inspecting and mutating the workbench state.
   * @ko 워크벤치 상태를 조회하고 제어하는 명령형 컨트롤러 API.
   */
  readonly controller: RedDokiaController;

  /**
   * Returns the imperative {@link RedDokiaController} instance.
   * @ko 명령형 {@link RedDokiaController} 인스턴스를 반환합니다.
   */
  getController?: () => RedDokiaController;

  /**
   * Root `.reddokia-root` DOM element created inside the host container.
   * @ko 호스트 컨테이너 내부에 생성된 루트 `.reddokia-root` DOM 엘리먼트.
   */
  readonly rootElement: HTMLElement;

  /**
   * Updates workbench options dynamically without destroying or remounting views.
   * @ko 뷰 언마운트 없이 워크벤치 설정 옵션을 동적으로 갱신합니다.
   */
  setOptions: (nextOptions: Partial<RedDokiaOptions>) => void;

  /**
   * Returns the persistent `HTMLElement` host container for a mounted view ID, or `null` if not yet mounted.
   * @ko 마운트된 특정 뷰 ID의 영구 `HTMLElement` 호스트 컨테이너를 반환합니다 (미마운트 시 `null`).
   */
  getViewHostElement: (viewId: string) => HTMLElement | null;

  /**
   * Tears down all event listeners, ResizeObservers, pop-out windows, and DOM nodes created by this instance.
   * @ko 인스턴스가 생성한 모든 이벤트 리스너, ResizeObserver, 팝아웃 창 및 DOM 노드를 정리하고 파괴합니다.
   */
  destroy: () => void;
}


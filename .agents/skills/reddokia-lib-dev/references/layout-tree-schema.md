# RedDokia Layout Tree Schema & Normalization Rules

## 1. 현대적 선언형 레이아웃 스키마 (`RedDokiaLayoutSchema` & `compileLayoutSchema`)

Golden Layout, FlexLayout, Lumino, Mosaic 등 현대 도킹 레이아웃 엔진들의 표준 설계와 동일하게, RedDokia은 **사용자 정의용 간결한 선언형 스키마(`RedDokiaLayoutSchema`)**와 **엔진 내부 런타임 정규화 트리(`SplitNode`)**를 분리합니다.

사용자는 `id`, `cachedSize`, `emptyBehavior`, `isCenterRootGroup`, `constraints` 같은 내부 엔진 필드를 작성할 필요 없이 직관적인 재귀 박스 트리(`row` / `col` / `views`)만 정의하면 되며, `compileLayoutSchema(schema)`가 이를 런타임 트리로 자동 컴파일합니다.

```ts
export const STUDIO_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 230, views: ['scene-tree'] },
    {
      type: 'col',
      size: 980,
      children: [
        {
          type: 'row',
          centerStage: true,
          size: 740,
          children: [
            { views: ['viewport-3d'], size: 620 },
            { views: ['shader-wgsl'], size: 380 }
          ]
        },
        { edgeSlot: 'bottom', size: 260, views: ['asset-drawer'] }
      ]
    },
    { edgeSlot: 'right-top', size: 290, views: ['entity-inspector'] }
  ]
};
```

## 2. 런타임 트리 노드 구조 (`LayoutNode = SplitNode | GroupNode`)

### `SplitNode`
- `id`: 고유 노드 ID (`compileLayoutSchema`가 자동 생성)
- `type`: `'split'`
- `orientation`: `'horizontal'` (`type: 'row'`) | `'vertical'` (`type: 'col'`)
- `size`: 부모 분할 축 내에서의 상대 크기 가중치 (기본값: `1000`)
- `isCenterStage?: boolean`: `true`일 경우 중앙 편집기 보호 구역으로 지정되어 절대 접히거나 제거되지 않음
- `constraints?: NodeConstraints`: `{ minSize?: number, maxSize?: number, priority?: 'fixed' | 'high' | 'normal', snap?: boolean }`
- `children: LayoutNode[]`: 자식 노드 배열

### `GroupNode`
- `id`: 고유 그룹 ID (`compileLayoutSchema`가 자동 생성)
- `type`: `'group'`
- `role`: `'document'` (중앙 편집기/스테이지용) | `'tool'` (사이드바/하단 도구창용) | `'any'`
- `isCenterRootGroup?: boolean`: `true`일 경우 모든 탭(`views`)이 닫혀도 그룹 컨테이너가 빈 상태로 유지됨
- `emptyBehavior`: `'keep'` | `'prune'` (`'prune'`인 일반 그룹은 탭이 0개가 되면 `normalizeTree`에서 자동 제거됨)
- `edgeSlot?: EdgeSlot`: `'left-top'` | `'left-bottom'` | `'right-top'` | `'right-bottom'` | `'bottom'` 중 하나로 지정 시 해당 EdgeBar 버킷과 연동됨
- `views: string[]`: 마운트된 뷰 ID 배열
- `activeViewId: string | null`: 현재 활성화된 탭 뷰 ID

## 3. 트리 정규화 및 제약조건 불변성 (`normalizeTree`, `reconcileRestoredTree` & `getEffectiveMinSize`)
1. **CenterStage 보호**: `isCenterRootGroup: true`인 그룹은 `views.length === 0`이어도 항상 `collapsed: false, emptyBehavior: 'keep'`을 유지한다. 스키마에 `centerStage: true`가 생략되었더라도 첫 번째 비-Edge 문서 그룹을 자동으로 보호 그룹으로 지정한다.
2. **EdgeSlot 보존 및 동적 생성**: `edgeSlot`이 지정된 그룹은 `views.length === 0`이 되면 트리에서 삭제되지 않고 `collapsed: true` 상태로 대기하며, 초기 스키마에 없던 Edge 슬롯으로 런타임에 탭을 드래그해도 해당 슬롯 그룹을 동적으로 생성·부착한다.
3. **최외곽 Root-Edge 전체 분할 (`dockViewToRootEdgeInTree`)**: 워크벤치 최외곽 경계(`left`, `right`, `top`, `bottom`)로 드롭 시 기존 루트의 방향과 일치하면 양끝 자식으로 삽입하고, 직교 방향이면 기존 루트를 새 최상위 `SplitNode`로 감싸 전체 폭/높이 분할을 생성한다.
4. **고아 뷰 정화 (`reconcileRestoredTree`)**: `localStorage` 또는 외부 JSON에서 복원된 트리의 `GroupNode.views` 중 현재 유효한 뷰 ID 집합(`validViewIds`)에 없는 유령 뷰를 자동 제거하고 `normalizeTree`로 빈 그룹을 정리한다.
5. **단일 자식 Split 병합**: 보호되지 않은 일반 `SplitNode`에서 자식이 1개만 남으면 불필요한 중첩을 막기 위해 부모 레벨로 자동 병합(Flatten)한다.
6. **재귀 최소 크기 보장 (`getEffectiveMinSize`)**: 하위 `SplitNode`가 중첩된 경우 동일 축이면 활성 자식들의 최소 크기 합산, 교차 축이면 활성 자식 중 최대 최소 크기를 재귀 계산하여 깊은 분할에서도 패널이 찌그러지지 않게 보장한다.
7. **그룹 단위 이동 및 슬롯 정체성 보존 맞교환 (`swapGroupsInTree`, `dockGroupToTargetInTree`)**:
   - 두 그룹을 맞교환(`swapGroupsInTree`)할 때 노드 객체를 통째로 바꾸면 `edgeSlot`이나 `isCenterRootGroup` 같은 슬롯 정체성이 훼손되므로, 반드시 자리(노드 속성)는 그대로 두고 `views`, `activeViewId`, `collapsed`만 교환한다.
   - 그룹 전체를 타겟 그룹이나 Root-Edge로 이동(`dockGroupToTargetInTree`, `dockGroupToRootEdgeInTree`)할 때 `sourceGroupId === targetGroupId`인 자기 자신 드롭은 즉시 No-op으로 차단한다.
8. **100% Zero-Unmount 플로팅 레이어 투영 (`RedDokiaLayoutState.floatingGroups`)**:
   - 플로팅 창(`RedDokiaFloatingGroup`)으로 분리된 뷰 역시 도킹 그리드 뷰와 동일한 **단일 평탄화 뷰 포털 컨테이너** 내에서 렌더링된다.
   - 다중 플로팅 창의 중첩 순서를 정확히 표현하기 위해 외곽 포털 래퍼에는 `z-index`를 부여하지 않고(단일 스태킹 컨텍스트 유지), 그리드 뷰는 `zIndex: 10`, 플로팅 프레임 크롬은 `zIndex: 30 + zOrder * 2`, 해당 플로팅 창의 활성 뷰 포털은 `zIndex: 31 + zOrder * 2`의 쌍(Pair)으로 투영하여 **그리드 ↔ 플로팅 간 이동 시 React 언마운트 0회**를 보장한다.

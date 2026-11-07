# SPEC 08: 그룹 통째 드래그 이동/맞바꾸기 (`Group Drag & Swap`) 및 도킹 프리뷰 스마트 HUD 명세

> **목표 점수**: 도킹 조작감 및 그룹 단위 이동 **6.5 → 10.0 / 10**
> **대상 파일**: `../src/types/index.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 해결해야 할 핵심 문제 (Problem Statement)

1. **여러 탭이 묶인 그룹을 통째로 옮길 수 없음**:
   - 현재는 개별 탭(`viewId`)만 드래그할 수 있다. 한 그룹에 탭 5개가 열려 있을 때 이 그룹 전체를 우측이나 하단으로 옮기거나 다른 그룹과 위치를 맞바꾸려면(Swap) 탭을 5번 드래그해야 한다.
2. **드래그 중 도킹 프리뷰가 반투명 박스뿐이라 현재 타겟의 의미가 모호함**:
   - 마우스를 움직일 때 파란색 사각형만 표시되어, 지금 놓으면 **탭 병합(`MERGE TAB`)**이 되는지, **그룹 분할(`SPLIT RIGHT`)**이 되는지, **최외곽 전체 분할(`ROOT BOTTOM`)**이 되는지 직관적인 텍스트/아이콘 피드백이 없다.

---

## 2. 상세 아키텍처 및 구현 명세

### 2.1 Direct-DOM 도킹 프리뷰 스마트 HUD 배지 (Zero-Allocation)
- `dropPreviewDomRef` 엘리먼트 내부 중앙에 `dropPreviewLabelDomRef` (`<span>`)를 배치한다.
- `pointermove` 중 React `setState`를 절대 호출하지 않고, `hitTestDockTarget` 결과(`hit.kind`, `hit.zone`, `hit.edgeSlot`, `hit.tabInsertIndex`)에 따라 **`dropPreviewLabelDomRef.current.textContent`만 Direct-DOM으로 즉시 갱신**한다:
  - `hit.kind === 'tab-bar'`: `""` (좁은 4px 세로 인디케이터 바일 때는 텍스트 숨김)
  - `hit.kind === 'edge-slot'`: `"EDGE DOCK · " + hit.edgeSlot.toUpperCase()`
  - `hit.kind === 'root-zone'`: `"ROOT SPLIT · FULL " + hit.zone.toUpperCase()`
  - `hit.kind === 'group-zone'`:
    - 개별 탭 드래그 중 & `hit.zone === 'center'`: `"MERGE INTO TAB GROUP"`
    - 그룹 전체 드래그 중 & `hit.zone === 'center'`: `"SWAP GROUPS (위치 맞바꾸기)"`
    - `hit.zone !== 'center'`: `"SPLIT " + hit.zone.toUpperCase()`

### 2.2 그룹 통째 드래그 핸들 및 트리 연산 (`../src/core/treeOps.ts`)
- 각 그룹 탭바의 좌측 끝(또는 탭 리스트 우측 여백 드래그)에 컴팩트한 **그룹 드래그 핸들 아이콘(`GripVertical`, 툴팁: `'그룹 전체 드래그하여 이동 또는 다른 그룹과 위치 맞바꾸기'`)**을 제공한다.
- 사용자가 그룹 핸들을 잡고 드래그할 때(`dragMode: 'group'`, `sourceGroupId`):
  1. **`hit.kind === 'group-zone' && hit.zone === 'center'` (그룹 1:1 위치 맞바꾸기 — `swapGroupsInTree`)**:
     - `sourceGroupId !== targetGroupId`일 때, 트리 내에서 두 `GroupNode`의 `views`, `activeViewId`, `role`을 서로 맞바꾸어(Swap) 즉시 두 패널의 위치를 교환한다!
     - 이때 `isCenterRootGroup` 및 `edgeSlot` 속성은 각 위치의 슬롯 정체성을 유지하기 위해 보존하고 내부 탭 목록(`views`, `activeViewId`)만 원자적으로 교환하면 트리 구조나 `CenterStage` 불변성이 100% 안전하게 유지된다!
  2. **`hit.kind === 'group-zone' && hit.zone !== 'center'` (그룹 통째 분할 이동 — `dockGroupToTargetInTree`)**:
     - `sourceGroup`의 모든 `views`와 `activeViewId`를 가진 새 그룹을 `targetGroupId`의 `left`/`right`/`top`/`bottom` 분할 자식으로 생성하고, 기존 `sourceGroup`은 비운 뒤 `normalizeTree`로 정리한다.
  3. **`hit.kind === 'root-zone'` (그룹 통째 최외곽 루트 분할 — `dockGroupToRootEdgeInTree`)**:
     - `sourceGroup`의 모든 `views`와 `activeViewId`를 최외곽 루트 분할 그룹으로 한 번에 이동시킨다.

---

## 3. 안전성 및 불변성 검증 (Verification Checklist)
- [x] **자기 자신 그룹 분할 방지 (Self-Group Drag No-Op Guard)**:
  - 개별 탭 드래그와 달리 그룹 통째 드래그(`dragMode === 'group'`)에서는 그룹의 모든 탭이 한꺼번에 이동하므로, `targetGroupId === sourceGroupId`인 위치(`center`, `left`, `right`, `top`, `bottom`, `tab-bar`)로 드롭할 때는 아무 작업도 수행하지 않고 즉시 반환(No-Op)한다.
- [x] **`CenterStage` 및 `EdgeSlot` 불변성 보호**: `swapGroupsInTree`에서 그룹 노드 자체를 교체하면 `edgeSlot: 'left-top'`이나 `isCenterRootGroup: true` 플래그가 엉뚱한 위치로 이동할 수 있다. 따라서 **노드의 위치/슬롯 메타데이터(`id`, `edgeSlot`, `isCenterRootGroup`, `size`)는 제자리에 두고 두 그룹의 `views` 배열과 `activeViewId`만 교환**하면 레이아웃 비율과 슬롯 불변성이 100% 완벽하게 보존된다!
- [x] **Zero-Unmount 보존**: 그룹 통째 이동이나 맞바꾸기 시에도 모든 뷰는 평탄화 뷰 포털에서 좌표만 재계산되므로 React 언마운트가 절대 발생하지 않는다.

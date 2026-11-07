# SPEC 04: 워크벤치 최외곽 (Root-Level Edge) 전체 분할 드롭존 명세

> **분류**: 반드시 있어야 하는 핵심 기능 #3 (Docking Mechanics)
> **대상 파일**: `../../src/types/index.ts`, `src/core/hitTester.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 문제 정의 (Problem Statement)

현재 탭 드래그 앤 드롭 히트 테스터(`../../src/core/hitTester.ts`)는 다음 3가지만 판별한다:
1. `edge-slot`: 좌/우/하단 스트라이프 바의 `L-TOP`, `L-BTM`, `R-TOP`, `R-BTM`, `Bottom` 버킷 위에 호버했을 때.
2. `tab-bar`: 개별 그룹의 상단 탭 헤더 영역에 호버했을 때.
3. `group-zone`: 개별 그룹의 컨텐츠 영역(`center`, `left`, `right`, `top`, `bottom`)에 호버했을 때.

**한계점**:
- 만약 중앙 영역이 이미 상하좌우 4개의 그룹으로 쪼개져 있을 때, 사용자가 **특정 그룹 하나를 쪼개는 것이 아니라 워크벤치 전체 폭을 가로지르는 최상단/최하단 패널이나 전체 높이를 차지하는 최좌측/최우측 분할 패널**을 만들고 싶어도 드롭할 수 있는 영역이 없다.
- VS Code, Dockview, Lumino는 모두 워크벤치 컨테이너의 최외곽 테두리(약 `8px` 마진)에 마우스를 가져가면 **Root-Level Edge Drop Zone**이 활성화되어 전체 컨테이너 기준 분할을 수행한다.

---

## 2. 충돌 없는 히트 테스트 우선순위 설계 (`../../src/core/hitTester.ts`)

워크벤치 최외곽에는 좌/우 `EdgeBar`와 그룹의 가장자리가 맞닿아 있으므로, 히트 테스트 우선순위가 모호하면 조작감이 망가진다. 따라서 **엄격한 4단계 우선순위**를 적용한다:

```mermaid
flowchart TD
  P["pointermove (localX, localY)"] --> C1{"1순위: edgeHoverSlot !== null?\n(스트라이프 바 버킷 위)"}
  C1 -- Yes --> R1["kind: 'edge-slot'"]
  C1 -- No --> C2{"2순위: 컨테이너 최외곽 8px 이내?\n(localX <= 8, localX >= W-8,\nlocalY <= 8, localY >= H-8)"}
  C2 -- Yes --> R2["kind: 'root-zone'\nzone: 'left' | 'right' | 'top' | 'bottom'"]
  C2 -- No --> C3{"3순위: 그룹 탭 헤더 영역?\n(localY <= g.top + 36)"}
  C3 -- Yes --> R3["kind: 'tab-bar'"]
  C3 -- No --> R4["4순위: kind: 'group-zone'\n(개별 그룹 내부 5-Zone)"]
```

### 2.1 왜 이 우선순위가 완벽한가?
1. **`edge-slot` (1순위)**: 마우스가 메인 그리드 바깥의 좌/우 48px 스트라이프 바(`L-TOP` 등)나 하단 상태바의 `Bottom` 버튼 위에 있으면 `edgeHoverSlot`이 감지되므로 언제나 `edge-slot`이 최우선 동작한다.
2. **`root-zone` (2순위)**: 마우스가 메인 그리드 안쪽이되 **최외곽 경계선에서 `8px` 이내**(`ROOT_EDGE_MARGIN = 8`)에 위치할 때만 발동한다.
   - `localY <= 8`일 때도 만약 그 위치가 특정 그룹의 탭바 중앙이라면 탭 순서 변경과 헷갈릴 수 있으므로, **상단(`top`) 루트 드롭존은 `localY <= 5` (최상단 5px 엣지)**로 더욱 정밀하게 제한하여 탭바 드래그(`y: 6 ~ 36px`)와 절대 겹치지 않게 설계한다!
   - 좌(`localX <= 8`), 우(`localX >= containerWidth - 8`), 하(`localY >= containerHeight - 8`)는 탭바와 겹치지 않으므로 `8px` 마진으로 쾌적하게 작동한다.
3. **Zero-Allocation 프리뷰 사각형 (`previewRect`)**:
   - `zone === 'top'`: `{ top: 0, left: 0, width: containerWidth, height: Math.round(containerHeight * 0.22) }`
   - `zone === 'bottom'`: `{ top: containerHeight - h, left: 0, width: containerWidth, height: Math.round(containerHeight * 0.22) }`
   - `zone === 'left'`: `{ top: 0, left: 0, width: Math.round(containerWidth * 0.22), height: containerHeight }`
   - `zone === 'right'`: `{ top: 0, left: containerWidth - w, width: Math.round(containerWidth * 0.22), height: containerHeight }`

---

## 3. 루트 분할 트리 변환 알고리즘 (`dockViewToRootEdgeInTree` in `../../src/core/treeOps.ts`)

사용자가 `kind === 'root-zone'`에서 드롭했을 때 호출되는 `dockViewToRootEdgeInTree(root, viewId, zone, defaultRole, fallbackFactory)`의 동작 사양:

1. **자체 단일 그룹 루트 분할 방지 (Self-Split No-Op Guard)**:
   - 만약 드래그 중인 `viewId`가 속한 그룹의 탭이 자기 자신 1개뿐(`views.length === 1`)이고, 그 그룹이 이미 해당 루트 가장자리의 유일한 자식이라면 불필요한 제거 후 재삽입을 하지 않고 즉시 원본 트리를 반환한다.
2. 기존 트리에서 `viewId`를 제거한다 (`removeView(clone)`).
3. 새로 생성할 그룹 노드 `newGroup`을 만든다 (`size: 240`, `cachedSize: 240`, `role: defaultRole`, `emptyBehavior: 'prune'`).
4. **`zone === 'left' | 'right'` (수평 루트 분할)**:
   - 만약 `clone.orientation === 'horizontal'`이면:
     - `zone === 'left'`일 때는 `clone.children.unshift(newGroup)`
     - `zone === 'right'`일 때는 `clone.children.push(newGroup)`
   - 만약 `clone.orientation === 'vertical'`이면:
     - 기존 루트(`clone`)의 `id`를 `'split-main-col'`로 변경하고, 이를 자식으로 감싸는 새로운 수평 `SplitNode`(`id: 'root-split'`, `orientation: 'horizontal'`)를 생성하여 좌/우에 `newGroup`을 배치한다.
5. **`zone === 'top' | 'bottom'` (수직 루트 분할) 및 `scanEdgeGroups` 호환성 보장**:
   - 만약 `clone.orientation === 'vertical'`이면:
     - `zone === 'top'`일 때는 `clone.children.unshift(newGroup)`
     - `zone === 'bottom'`일 때는 `clone.children.push(newGroup)`
   - 만약 `clone.orientation === 'horizontal'`이면:
     - 기존 `clone`의 `id`를 `'split-main-row'`로 변경하고, 최상위에 새로운 수직 `SplitNode`(`id: 'root-split'`, `orientation: 'vertical'`)를 생성하여 상단(`top`) 또는 하단(`bottom`)에 `newGroup`을 배치한다.
   - **`scanEdgeGroups` 재귀 탐색 안전성**: `scanEdgeGroups(root)`는 트리 깊이에 관계없이 재귀적으로 모든 자식 노드를 순회하므로, 루트가 수직(`vertical`) `SplitNode`로 감싸지더라도 내부의 `split-left-col`, `split-right-col` 및 5개 `edgeSlot` 그룹을 100% 정상 탐색한다. 또한 `dockViewToEdgeSlotInTree`가 좌/우 Edge 슬롯을 동적 생성할 때는 최상위 루트가 수직일 경우 내부의 첫 번째 수평(`horizontal`) 메인 Row(`split-main-row`)를 찾아 그 좌/우에 부착하도록 보장한다.
6. 마지막으로 `normalizeTree(mutated, true, fallbackFactory)`를 거쳐 정규화된 트리와 새 그룹 ID(`activeGroupId: newGroup.id`)를 반환한다.

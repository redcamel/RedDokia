# 엔진 아키텍처

`RedDokia`가 복잡한 트리 변형 중에도 뷰 컴포넌트를 언마운트하지 않고, 고주사율 모니터에서 끊김 없이 리사이즈하는 내부 설계 원리를 설명합니다.

---

## 1. 평탄화 포털 뷰 레이어 (Zero-Unmount View Layer)

일반적인 재귀형 React 스플릿 레이아웃은 분할 트리의 중첩 구조에 맞춰 자식 컴포넌트를 그대로 렌더링합니다. 이 방식에서는 패널을 분할하거나 다른 영역으로 옮길 때 DOM 부모 깊이가 바뀌어 **React가 기존 컴포넌트를 언마운트하고 새로 마운트**하게 되며, 그 과정에서 WebGPU/WebGL 컨텍스트, 터미널 세션, Iframe 상태가 유실됩니다.

`RedDokia`는 **논리적 레이아웃 트리**와 **실제 뷰 DOM 호스트**를 분리해 이 문제를 해결합니다.

```text
논리적 레이아웃 트리 (SplitNode / GroupNode)
                   │
                   ▼
      solveLayoutGeometry(tree, viewport)
        ├──► 그리드 크롬 레이어 (탭 헤더 · 분할선 · 드로어 프레임)
        └──► 영구 뷰 호스트 맵 (뷰당 단일 DOM 호스트 유지)
               ├── React createPortal (최초 활성화 시 1회 마운트)
               └── 위치에 따라 호스트 노드만 재배치:
                     • 메인 그리드 / 오버레이 드로어 레이어
                     • 플로팅 윈도우 컨테이너
                     • 외부 브라우저 팝아웃 창 (window.open)
```

1. `solveLayoutGeometry`가 현재 트리와 컨테이너 크기로부터 모든 그룹과 활성 뷰의 절대 픽셀 좌표(`top`, `left`, `width`, `height`)를 계산합니다.
2. 각 뷰는 고유한 영구 DOM 호스트 엘리먼트를 하나씩 할당받으며, React 컴포넌트는 `createPortal`을 통해 이 호스트 내부에 마운트됩니다.
3. 탭이 분할·플로팅·드로어·외부 팝아웃 창 사이를 이동할 때는 호스트 엘리먼트의 CSS 좌표와 부모 부착 위치만 갱신되므로 React 서브트리는 유지됩니다.

---

## 2. 정적 버퍼 기하학 솔버 & Direct-DOM 리사이징

120Hz 환경에서 분할선을 드래그하면 약 `8.3ms`마다 레이아웃 좌표 계산과 도킹 히트 테스트가 실행됩니다. 이 구간에서 매 프레임 새 객체나 배열을 할당하고 React 상태를 갱신하면 가비지 컬렉션(GC) 지연과 전체 리렌더링 비용이 발생합니다.

- **사전 할당 스크래치 버퍼**: `geometrySolver`는 트리 깊이별 계산에 모듈 단위의 고정 크기 `Float64Array` / `Uint8Array` 버퍼와 재사용 결과 객체(`createSolvedGeometryBuffer`)를 사용해 드래그 중 임시 힙 메모리 할당을 피합니다.
- **Direct-DOM Fast-Path**: 분할선 드래그 진행 중(`pointermove` / `requestAnimationFrame`)에는 React 상태를 갱신하지 않고 그룹·뷰·분할선 DOM 노드의 `style` 좌표만 직접 갱신하며 `onViewResize` 콜백을 전달합니다. 드래그가 끝나는 `pointerup` 시점에 한 번만 최종 비율을 React 상태와 히스토리에 반영합니다.

---

## 3. 2-Pass 크기 제약 해법 & 트리 정규화

- **축 인식 2-Pass 크기 분배**: 부모 분할 방향(`horizontal` / `vertical`)과 각 노드의 `fixed`, `minWidth`/`maxWidth`, `minHeight`/`maxHeight`, 활성 탭의 크기 제약을 합산해 1차 비율 배분 후 최소·최대 한계를 초과한 잉여·부족 픽셀을 나머지 가변 노드에 재분배합니다.
- **트리 정규화 (`normalizeTree`)**: 탭 닫기나 이동이 일어날 때마다 빈 일반 그룹과 자식이 하나만 남은 불필요한 중간 `SplitNode`를 자동으로 정리하되, `isCenterStage` 및 `edgeSlot` 노드의 구조적 위치는 보존합니다.

---

## 관련 자료

- **코어 솔버 API**: [`solveLayoutGeometry`](../api/functions/solveLayoutGeometry) · [`createSolvedGeometryBuffer`](../api/functions/createSolvedGeometryBuffer) · [`hitTestDockTarget`](../api/functions/hitTestDockTarget) · [`normalizeTree`](../api/functions/normalizeTree)

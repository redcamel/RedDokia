# SPEC 09: 2D 십자 교차점 (`Corner Sash Intersection`) 대각선 동시 리사이즈 명세

> **목표 점수**: 2D 교차점 (Corner) 동시 리사이즈 **6.0 → 10.0 / 10**
> **대상 파일**: `../src/types/index.ts`, `src/core/geometrySolver.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 해결해야 할 핵심 문제 (Problem Statement)

- 현재 RedDokia은 가로(`horizontal`) Sash와 세로(`vertical`) Sash를 각각 1차원(좌우 또는 상하)으로만 드래그할 수 있다.
- 3D/WebGPU 게임 스튜디오나 CAD, 4분할 에디터 환경에서는 가로 분할선과 세로 분할선이 만나는 **십자(+) 또는 T자 교차점(Intersection Corner)**을 마우스로 잡고 대각선(`cursor-move` / `all-scroll`)으로 움직여 **가로 비율과 세로 비율을 한 번에 120fps로 조절**하는 조작감이 필수적이다.

---

## 2. 상세 아키텍처 및 구현 명세

### 2.1 교차점 기하학 타입 정의 (`../src/types/index.ts`)
```ts
/**
 * 수평 분할 Sash(세로선)와 수직 분할 Sash(가로선)가 직교하여 만나는 2D 코너 리사이즈 핸들 정보
 */
export interface SashIntersectionGeometry {
  /** 교차점 고유 ID (`corner-${horizSash.id}-${vertSash.id}`) */
  id: string;
  /** 좌우 분할을 담당하는 수평(`orientation: 'horizontal'`) Sash 참조 */
  horizSash: SashGeometry;
  /** 상하 분할을 담당하는 수직(`orientation: 'vertical'`) Sash 참조 */
  vertSash: SashGeometry;
  /** 교차점 히트 박스의 절대 픽셀 좌표 (14x14px) */
  rect: Rect;
}
```
- `SolvedGeometry` 인터페이스에 `intersections?: SashIntersectionGeometry[]` (또는 필수 `intersections: SashIntersectionGeometry[]`)를 추가한다.

### 2.2 `solveLayoutGeometry` 내 Zero-Allocation 교차점 자동 감지 (`../src/core/geometrySolver.ts`)
트리 순회가 끝나고 `sashes` 배열(`0 .. sashCount - 1`)이 확정된 직후, 추가 힙 할당 없이 교차점을 계산한다:
- 수평 분할 Sash(`hSash.orientation === 'horizontal'`, 화면상 세로 분리선)의 중심 X 좌표:
  `cx = hSash.rect.left + hSash.rect.width * 0.5`
- 수직 분할 Sash(`vSash.orientation === 'vertical'`, 화면상 가로 분리선)의 중심 Y 좌표:
  `cy = vSash.rect.top + vSash.rect.height * 0.5`
- **직교 교차 판정 조건** (`TOLERANCE = 6px`):
  - `cx >= vSash.rect.left - TOLERANCE && cx <= vSash.rect.left + vSash.rect.width + TOLERANCE`
  - `cy >= hSash.rect.top - TOLERANCE && cy <= hSash.rect.top + hSash.rect.height + TOLERANCE`
- 조건 만족 시 중심점 `(cx, cy)`에 크기 `14 × 14px` (`top: Math.round(cy - 7)`, `left: Math.round(cx - 7)`, `width: 14`, `height: 14`)의 `SashIntersectionGeometry`를 In-Place 재사용 방식으로 기록한다.

### 2.3 듀얼 정적 버퍼 기반 120fps 2D 동시 리사이즈 (`RedDokiaWorkbench.tsx`)
- **핵심 안전성 설계 (버퍼 충돌 원천 차단)**:
  - 기존 1차원 Sash 리사이즈는 단일 정적 버퍼(`_sashActiveMask`, `_sashInitialPx` 등)를 사용한다.
  - 2D 코너 드래그 시에는 X축(`horizSash`)과 Y축(`vertSash`) 두 개의 `SplitNode`를 동시에 계산해야 하므로, **X축 전용 정적 스크래치 버퍼 세트**와 **Y축 전용 정적 스크래치 버퍼 세트**를 분리하여 선언한다!
  - 마우스 `pointermove` 시 `deltaX = moveEvent.clientX - startX`는 `horizSash`의 자식들에 Cascade Push 알고리즘으로 적용하고, `deltaY = moveEvent.clientY - startY`는 `vertSash`의 자식들에 Cascade Push 알고리즘으로 동시에 적용한 뒤 단 한 번의 `requestAnimationFrame(applyFastDomFrame)`으로 그룹/뷰/Sash/교차점 DOM 위치를 일괄 갱신한다.
- **더블클릭 균등 분할**:
  - 2D 교차점을 더블클릭하면 가로 `SplitNode`와 세로 `SplitNode` 양쪽 모두에 `equalizeSplitChildrenInTree`를 동시에 적용하여 즉시 정중앙 십자(+) 균등 분할로 맞춘다!

---

## 3. 안전성 및 성능 검증 (Verification Checklist)
- [x] **Zero-Allocation 100% 보장**: `intersections` 배열 또한 `sashes`와 동일하게 `reuseInPlace` 시 기존 원소 객체를 재사용하고 `intersections.length = intersectionCount`로 잘라내므로 `requestAnimationFrame` 중 가비지 컬렉션(GC)이 전혀 발생하지 않는다.
- [x] **Sash와의 히트 우선순위**: 1차원 Sash는 `z-20`, 2D 교차점 핸들은 `z-30`으로 배치하여 교차점 근처에서는 2D 핸들이 우선 잡히도록 보장한다.

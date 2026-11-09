# 2. 코어 엔진 아키텍처 명세 (Core Engine Architecture Spec)

`RedDokia`의 코어 엔진(`src/core/`)은 **React 리렌더링 병목 제거**, **고빈도 실행 구간 Zero-Allocation(GC 부하 최소화)**, 그리고 **외부 CSS 오염이 없는 순수 테마 토큰 시스템**이라는 세 가지 대원칙 위에 구축되었습니다.

---

## 2.1 Zero-Unmount Flattened View Layer & Cross-Window Portal (`SPEC 10, 12, 58`)

전통적인 재귀적 React 트리 렌더링에서는 그룹이 분할되거나 탭이 다른 분할 노드로 이동할 때 DOM 계층 깊이가 바뀌면서 **React 컴포넌트가 언마운트(Unmount)된 후 다시 마운트(Remount)** 됩니다.
이는 다음과 같은 치명적 문제를 유발합니다:
- **WebGPU / WebGL 3D 캔버스 컨텍스트 유실**
- **Iframe 리로드 및 내부 상태 초기화**
- **Xterm.js 터미널 세션 및 에디터 스크롤/히스토리 유실**

### 해결 아키텍처
1. `solveLayoutGeometry`가 레이아웃 트리를 순회하며 각 그룹(`groupRects`)과 활성 뷰(`viewRects`)의 **워크벤치 컨테이너 기준 절대 픽셀 좌표(`top`, `left`, `width`, `height`)**를 계산합니다.
2. `<RedDokiaWorkbench />`는 각 뷰마다 영구 DOM 호스트(`viewHostElementsRef`)를 생성하여 트리 구조와 무관하게 **단일 평탄화 오버레이 레이어**의 직계 자식으로 렌더링합니다.
3. 탭이 다른 그룹으로 이동하거나 분할·플로팅·Slide-Over 드로어 전환은 물론, **멀티 모니터 팝아웃 창(`PopoutWindowPortal`)으로 분리되었다가 메인 창으로 복귀해도 해당 뷰의 React 컴포넌트는 단 1회도 언마운트되지 않으며**, 오직 CSS 좌표 및 호스트 DOM 부착 위치만 갱신됩니다.

---

## 2.2 Virtual Geometry Pixel Solver & Zero-Allocation 버퍼 (`SPEC 13, 19`)

120Hz 모니터 환경에서 Sash를 드래그할 때 매 프레임(`8.33ms`)마다 기하학 솔버와 히트 테스터가 호출됩니다. 이 구간에서 임시 배열(`filter`, `map`, `slice`)이나 임시 사각형 객체를 생성하면 가비지 컬렉션(GC) 스파이크로 인해 프레임 드랍이 발생합니다.

### 정적 `TypedArray` 스크래치 버퍼 (`src/core/geometrySolver.ts`)
```ts
const MAX_TREE_DEPTH = 32;
const MAX_SPLIT_CHILDREN = 32;
const SCRATCH_STRIDE = MAX_SPLIT_CHILDREN;

const _scratchCollapsedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchFixedFlags = new Uint8Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchAllocatedSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMinSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
const _scratchMaxSizes = new Float64Array(MAX_TREE_DEPTH * SCRATCH_STRIDE);
```
- 재귀 순회 깊이(`depth`)별로 독립된 오프셋 슬롯(`depth * SCRATCH_STRIDE + i`)을 사용하여, 단 한 개의 임시 배열도 생성하지 않고 자식 노드들의 접힘 여부, 고정(`fixed`) 여부, 할당 픽셀 크기를 계산합니다.

### In-Place 객체 재사용 (`createSolvedGeometryBuffer`, `createDockHitTargetBuffer`)
- Sash 드래그(`requestAnimationFrame`) 시 `fastGeometryBufferRef.current`를 `solveLayoutGeometry`의 `targetBuffer` 인자로 전달하여 기존 `Rect`, `GroupGeometry`, `ViewGeometry`, `SashGeometry` 인스턴스의 숫자 프로퍼티만 In-Place로 덮어씁니다.
- 계산된 좌표는 React 상태를 거치지 않고 `groupDomRefs`, `viewDomRefs`, `sashDomRefs`의 `HTMLElement.style`에 직접 반영(Direct-DOM Fast-Path)되며, 드래그가 끝나는 `pointerup` 시점에 단 한 번 React 상태를 동기화합니다.

---

## 2.3 축 인식(Axis-Aware) 최소·최대·고정 픽셀 제약 솔버 (`SPEC 42, 46`)

- 그룹(`RedDokiaGroupSchema`), 분할(`RedDokiaSplitSchema`), 그리고 개별 뷰(`RedDokiaViewSpec`)마다 `minWidth`, `maxWidth`, `minHeight`, `maxHeight`, 그리고 `fixed: true`를 선언할 수 있습니다.
- `getEffectiveMinSize` 및 `getEffectiveMaxSize`가 부모 분할 축(`horizontal` = 폭, `vertical` = 높이)과 현재 그룹의 활성 탭(`activeViewId`) 스펙을 결합하여 유효 픽셀 하한·상한을 계산하며, 2-Pass 기하학 솔버, 1D/2D Sash 리사이저, 플로팅 8방향 리사이저, Slide-Over 드로어 리사이저 전 구간에서 일관되게 강제됩니다.

---

## 2.4 Zero-Tailwind 순수 `.rd-*` 스코프 CSS & 테마 토큰 아키텍처 (`SPEC 18, 39, 71`)

- `RedDokia` 코어 컴포넌트(`src/components/`)는 외부 유틸리티 CSS 프레임워크에 전혀 의존하지 않으며, 오직 `.rd-*`, `.reddokia-*`, `.ws-themed-*` 자체 클래스와 `--rd-*` CSS 변수만으로 스타일링됩니다.
- `.reddokia-root` 고우선순위 스코프 리셋으로 호스트 앱의 전역 스타일 침투를 방어하며, 다크/라이트 테마별로 분리된 엘리베이션 그림자(`--rd-shadow-*`)와 시맨틱 상태 컬러(`--rd-color-warning`, `--rd-color-success`, `--rd-color-danger`), 그리고 `islandGap = 0` 테마에서도 가려지지 않는 포커스 링 오버레이(`z-index: 15`)를 제공합니다 (`SPEC 71`).

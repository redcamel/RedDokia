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

## 2.4 Zero-Tailwind 순수 `.rd-*` 스코프 CSS & 테마 토큰 아키텍처 (`SPEC 18, 39, 71, 72, 73, 74, 75, 76, 77`)

- `RedDokia` 코어 컴포넌트(`src/components/`)는 외부 유틸리티 CSS 프레임워크에 전혀 의존하지 않으며, 오직 `.rd-*`, `.reddokia-*`, `.ws-themed-*` 자체 클래스와 `--rd-*` CSS 변수만으로 스타일링됩니다.
- `.reddokia-root` 고우선순위 스코프 리셋으로 호스트 앱의 전역 스타일 침투를 방어하며, 다크/라이트 4종 전 테마(`ws-islands`, `ws-darcula`, `ws-light`, `ws-classic-light`)에 분리된 엘리베이션 그림자(`--rd-shadow-*`)와 시맨틱 상태 컬러(`--rd-color-warning`, `--rd-color-success`, `--rd-color-danger`), 플로팅·드로어·팝아웃 표면의 Teal 액센트 통일, 런타임 `customTheme`의 폰트/시맨틱 CSS 변수 확장 매핑, `islandGap = 0` 테마에서도 가려지지 않는 포커스 링 오버레이(`z-index: 15`), 그리고 `@media (prefers-reduced-motion: reduce)` 모션 민감성 접근성(WCAG 2.1 AAA) 지원을 제공합니다 (`SPEC 71, 75, 76, 77`).
- **특수 레이아웃 엣지 케이스, 스태킹 컨텍스트 및 마이크로 UX 정밀 마감 (`SPEC 72, 73, 74, 75, 76, 77`)**:
  - **Headerless 4면 라운드 클리핑 & Maximized 직각 밀착**: `showHeader: false` 그룹의 뷰 프레임(`data-reddokia-headerless="true"`)은 상·하단 4면 모두 `--rd-island-radius` 곡률로 클리핑되며, 최대화된 플로팅 창(`data-reddokia-maximized="true"`)은 `border-radius: 0`으로 스테이지에 빈틈없이 밀착됩니다.
  - **Floating 탭바 좌측 고정 슬롯, 8방향 리사이저 호버 가이드 & SE 코너 그립 위계**: 플로팅 창의 `FLOAT` 배지는 `.rd-tabbar__left` 내부의 고정 슬롯에 배치되어 다중 탭 스크롤 시에도 잘리지 않으며, 비활성 플로팅 창의 우하단(`se`) 코너 그립은 감쇠(`opacity: 0.42`)되었다가 활성/호버 시에만 `--rd-accent-teal`로 점등되고 8방향 리사이저 호버 시 촉각적 가이드 하이라이트를 제공합니다 (`SPEC 72, 76`).
  - **Slide-Over Drawer 스태킹 컨텍스트 분리 & 소형 그룹 오버플로우 Flip-Up/자동 스크롤**: 드로어 그룹(`.rd-group--drawer`)은 배경 크롬(`.rd-drawer__chrome`, `z-28`)과 헤더/리사이즈 핸들(`z-30`, 오버플로우 오픈 시 `z-310`)을 뷰 포털(`z-29`)과 분리하며, 탭 오버플로우 메뉴(`.rd-tabbar__overflow-menu`) 오픈 시 현재 활성 탭으로 자동 스크롤(`scrollIntoView`)하고 하단 근접 시 상향 팝오버(`--up`)로 전환하여 잘림을 방지합니다 (`SPEC 73, 76`).
  - **Root-Edge 도킹 필 중앙 고정 스케일링 & 단일/다중 탭 Pop-out 메타데이터 동기화**: 최외곽 Root-Edge 도킹 필(`.rd-root-pill`) 활성 시 `translateX/Y(-50%) scale(1.12)`를 유지하며, 단일 및 다중 탭 팝아웃 헤더의 하단 보더 정렬·마우스 휠 가로 스크롤·`dirty`/`badge`/`pinned`(`.rd-popout__pin-badge`)/`preview` 메타데이터를 메인 창과 100% 동기화합니다 (`SPEC 73, 74, 77`).
  - **잠금 그룹(`locked: true`) 불변성 보호, 컨텍스트 메뉴 Lock/Unlock 토글 & 전 구간 다국어(`i18n`)**: 잠금 그룹에 `<Lock /> LOCKED` 배지를 표시하고 내부 탭 닫기/분할/분리/드래그 이탈 및 상단 `Layout` 메뉴 분할을 원천 보호하며, 우클릭 컨텍스트 메뉴에서 그룹 잠금을 즉시 토글할 수 있고 드래그 프리뷰 HUD·도킹/플로팅/팝아웃 토스트·빌트인 커맨드 팔레트 전 구간이 `localeStrings`(`ko`/`en`)와 100% 연동됩니다 (`SPEC 74, 75, 76, 77`).
  - **전역 팝오버/모달/2D 코너 Sash 키보드 접근성 & 워크벤치 스코프 토스트**: 상단 `WorkbenchTopBar` 메뉴(`role="menuitem"`, 그리드·플로팅·팝아웃 전체 오픈 뷰 체크마크 동기화, `< 640px` 반응형 메뉴 유지 포함), 탭 오버플로우 팝오버, 다중 탭 `PopoutWindowPortal`, `TabContextMenu`, `CommandPaletteModal`(아이콘 `<ViewIcon />` 렌더링, 검색어 지우기 버튼, 하단 푸터 포함), 그리고 1D/2D 코너 Sash(`Enter` 십자 균등 분할 포함) 전 구간에서 키보드 탐색 및 `:focus-visible` 배경 하이라이트를 지원하며, 토스트 알림(`.rd-toast`)은 워크벤치 컨테이너 내부(`position: absolute`)에 스코핑됩니다 (`SPEC 75, 76, 77`).
  - **120fps Sash 드래그 하이라이트 유지 & Flat/Island 테마 그림자 분리**: 1D/2D Sash 및 Drawer Sash 드래그 중 `data-dragging="true"` 속성을 유지하여 고속 이동 시에도 액센트 라인 깜빡임을 방지하며, 0px Gap 클래식 테마(`ws-darcula`, `ws-classic-light`)는 도킹 그룹 그림자를 `none`으로 분리하고 오버레이 그림자 토큰(`--rd-shadow-*`)은 4종 전 테마에 완비하여 경계면 그림자 중첩(Halo)을 제거합니다 (`SPEC 72, 75`).

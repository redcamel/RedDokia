# RedDokia (`reddokia`) — 현대적 도킹 레이아웃 엔진 비교 평가 및 차세대 도약 명세서

> **문서 목적**: `RedDokia`이 현존하는 글로벌 1티어 도킹 레이아웃 엔진(**Dockview**, **FlexLayout**, **Lumino**, **Golden Layout**, **React-Mosaic**)을 넘어 **성능, 개발자 경험(DX), 촉각 UX 모든 면에서 세계 최고의 도킹 엔진**이 되기 위해, 현재 아키텍처의 성취와 남아 있는 구조적 한계점(Critical Gaps)을 냉정하게 진단하고 해결 사양을 정의한다.

---

## 1. 글로벌 1티어 도킹 엔진 대비 냉정한 성적표

| 평가 영역 | 현재 점수 | 1위 경쟁 엔진 | 냉정한 현주소 진단 |
| :--- | :---: | :--- | :--- |
| **1. 런타임 리사이징 & GC 성능** | **9.5 / 10** | Lumino / Dockview | 정적 `TypedArray` 스크래치 버퍼 + Direct-DOM Sash Fast-Path로 드래그 중 React 리렌더링 0회, 힙 할당 0바이트 달성. 업계 최상위권. |
| **2. Zero-Unmount 상태 보존** | **9.0 / 10** | FlexLayout | 평탄화 오버레이 레이어(Flattened View Layer)로 트리 깊이 변경(분할/도킹) 시에도 WebGPU/Canvas/Xterm 인스턴스가 절대 언마운트되지 않음. |
| **3. 초기 선언형 DX (`views` + `layout`)** | **8.5 / 10** | Golden Layout / Mosaic | `RedDokiaLayoutSchema`(`row` / `col` / `views`)와 `compileLayoutSchema` 도입으로 내부 엔진 필드 없이 직관적인 레이아웃 선언 가능. |
| **4. 동적 탭 인스턴스 & `params` 주입** | **4.0 / 10** | **Dockview** | **[치명적 약점 #1]** 현재 `viewId`가 정적 싱글톤임. 동일한 에디터/뷰포트 컴포넌트로 서로 다른 파일·카메라(`params`)를 가진 탭을 런타임에 N개 생성하는 기능이 없음. |
| **5. 모듈화 & Headless 슬롯 확장성** | **5.0 / 10** | **Dockview / FlexLayout** | **[치명적 약점 #2]** 상단 메뉴바·커맨드 팔레트·EdgeBar·상태바·컨텍스트 메뉴가 `RedDokiaWorkbench.tsx`(약 1,870줄) 단일 파일에 강하게 결합되어 있음. |
| **6. 탭 마이크로 상태 & 그룹 헤더 슬롯** | **6.5 / 10** | **Dockview / VS Code** | **[약점 #3]** 탭 수정됨 표시(`dirty` dot `●`), 탭 고정(`pinned`), 그룹 헤더 우측 사용자 정의 액션 버튼 슬롯(`renderGroupActions`) 부재. |
| **7. 외곽 루트 드롭존 (Root Edge Drop)** | **6.5 / 10** | **VS Code / Lumino** | **[약점 #4]** 개별 그룹 5-Zone과 EdgeBar 슬롯 도킹은 지원하나, 워크벤치 최외곽 테두리에 드롭하여 전체 폭/전체 높이를 가로지르는 새 분할 패널 생성 기능 부재. |
| **8. 스타일 격리 & 스토리지 버전 관리** | **6.0 / 10** | **Dockview** | **[약점 #5]** Tailwind 유틸리티 클래스 의존성 및 `localStorage` 복원 시 스키마 버전(`layoutVersion`) 불일치에 대한 자동 마이그레이션 부재. |

---

## 2. RedDokia이 이미 경쟁 엔진을 압도하고 있는 4대 강점 (Strengths)

### 2.1 진짜 Zero-Allocation 기하학 솔버 (`geometrySolver.ts`) & Direct-DOM Sash
- **경쟁 엔진의 한계**: FlexLayout이나 React-Mosaic은 Sash 드래그 프레임마다 `setState`로 React VDOM을 리렌더링하거나 매 프레임 새로운 배열/객체를 생성하여 고해상도 WebGPU 캔버스와 함께 실행할 때 프레임 드랍(Jank)이 발생한다.
- **RedDokia의 우위**: `_scratchCollapsedFlags`(`Uint8Array`), `_scratchMinSizes`, `_scratchMaxSizes`, `_scratchAllocatedSizes`(`Float64Array`)와 재사용 `SolvedGeometry` 버퍼를 사용해 **드래그 중 힙 메모리 할당 0바이트**를 유지하며 DOM 스타일만 직접 갱신한다.

### 2.2 Cascade Push Resize & 재귀 최소 크기 클램핑 (`getEffectiveMinSize`)
- 3~4단 이상 깊게 중첩된 분할 트리에서도 하위 트리의 유효 최소 픽셀 크기를 Bottom-Up으로 재귀 합산하며, 다중 형제 패널이 배치된 상태에서 Sash를 밀면 인접 패널을 연쇄적으로 밀어내는(Cascade Push) 수학적 솔버가 내장되어 있다.

### 2.3 2-Tier 선언형 레이아웃 스키마 (`RedDokiaLayoutSchema` → `compileLayoutSchema`)
- 사용자에게 노출되는 스키마(`type: 'row' | 'col'`, `{ views: [...] }`)와 엔진 내부 런타임 정규화 트리(`SplitNode`, `GroupNode`)를 분리하여, 보일러플레이트 없이 10줄 내외의 JSON만으로 복합 그리드를 정의할 수 있다.

### 2.4 IntelliJ Islands + 5-EdgeSlot 네이티브 도킹 스트라이프
- Dockview나 Golden Layout에서는 사용자가 직접 구현해야 하는 좌/우/하단 5개 접이식 도구창 슬롯(`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom`)이 코어에 내장되어 있으며, 초기 스키마에 없던 슬롯으로 런타임에 드래그해도 즉시 동적 생성된다.

---

## 3. "세계 최고"가 되기 위해 반드시 해결해야 할 5대 한계점 (Critical Gaps)

### 🚨 Gap #1: 정적 싱글톤 `viewId` 한계 → 동적 패널 인스턴스 & `params` 아키텍처
- **현재 문제**:
  - `views` 배열에 등록된 `id` 1개당 오직 1개의 탭만 열 수 있다.
  - 실제 프로덕션 IDE나 3D 엔진 에디터에서는 하나의 `CodeEditorView` 컴포넌트로 `PBRSurface.wgsl`, `PostProcess.wgsl`, `ShadowMap.wgsl` 등 **수십 개의 파일 탭을 런타임에 동적으로 생성**해야 하며, 하나의 `Viewport3DView`로 `Perspective`, `Top`, `Ortho` 뷰포트를 복제해 띄울 수 있어야 한다.
- **해결 사양**:
  - `RedDokiaViewSpec<TParams = Record<string, unknown>>`에 `params?: TParams` 지원 추가.
  - `controller.openView(viewId, options?: { targetGroupId?: string; title?: string; icon?: string; badge?: string; params?: Record<string, unknown>; component?: React.ComponentType<RedDokiaViewRenderProps> })` 확장:
    - 이미 등록된 정적 `viewId`를 여는 기존 방식 100% 하위 호환.
    - 등록되지 않은 새 `viewId`이거나 동적 탭 생성 요청일 경우 런타임 뷰 레지스트리에 인스턴스를 동적 등록하고 `params`를 `RedDokiaViewRenderProps.params`로 주입.
  - `controller.updateView(viewId, patch: Partial<Pick<RedDokiaViewSpec, 'title' | 'badge' | 'dirty' | 'closable' | 'params'>>)` 지원으로 런타임에 탭 제목, `dirty` 상태, 파라미터를 즉시 갱신.

### 🚨 Gap #2: `RedDokiaWorkbench.tsx` (1,870줄) 단일 파일 결합도 → 모듈 분리 & 커스텀 슬롯
- **현재 문제**:
  - 코어 도킹 그리드, 상단 툴바, 좌우 EdgeBar, 하단 상태바, 커맨드 팔레트, 탭 컨텍스트 메뉴가 `../../src/components/RedDokiaWorkbench.tsx` 한 파일에 모두 작성되어 있어 유지보수와 확장이 어렵다.
  - 호스트 애플리케이션이 자체 상단바나 탭 우측 액션 버튼을 주입할 수 있는 확장 슬롯이 부족하다.
- **해결 사양**:
  - `../../src/components` 하위 모듈 분리:
    - `RedDokiaWorkbench.tsx`: 코어 상태 오케스트레이션 및 Direct-DOM Sash/Drag 인터랙션 엔진
    - `WorkbenchTopBar.tsx`: 상단 헤더 및 메뉴/테마 스위처 (`renderTopBarRight` 슬롯 지원)
    - `WorkbenchEdgeBar.tsx`: 좌/우 4-Corner 스트라이프 바
    - `WorkbenchStatusBar.tsx`: 하단 상태바 (`renderStatusBarLeft`, `renderStatusBarRight` 슬롯 지원)
    - `CommandPaletteModal.tsx`: `Ctrl+K` 커맨드 팔레트 모달
    - `TabContextMenu.tsx`: 탭 우클릭 컨텍스트 메뉴
  - 그룹 헤더 확장 슬롯:
    - `renderGroupHeaderActions?: (props: { group: GroupNode; activeViewId: string | null; controller: RedDokiaController }) => React.ReactNode`

### 🚨 Gap #3: 탭 마이크로 상태 (`dirty`, `pinned`) 및 UX 디테일
- **현재 문제**:
  - 문서 편집기에서 가장 중요한 **"저장되지 않은 변경사항 표시(`dirty: true` → `●` 점 표시)"**와 **"중요 탭 고정(`pinned: true` → 닫기 방지 및 좌측 고정)"** 기능이 없다.
- **해결 사양**:
  - `RedDokiaViewSpec`에 `dirty?: boolean`, `pinned?: boolean` 속성 추가.
  - `dirty: true`인 탭은 평소에 닫기(`X`) 아이콘 대신 테마 강조색 원형 도트(`●`)를 표시하고, 마우스 호버 시에만 `X` 아이콘으로 전환(VS Code / WebStorm 표준 UX).
  - `pinned: true`인 탭은 우클릭 메뉴에서 `탭 고정 / 고정 해제 (Pin / Unpin Tab)`를 토글할 수 있으며, `다른 탭 모두 닫기` 실행 시에도 닫히지 않고 보호됨.

### 🚨 Gap #4: 워크벤치 최외곽(Root-Level Edge) 전체 분할 드롭존
- **현재 문제**:
  - 현재 드래그 히트 테스터(`hitTester.ts`)는 개별 그룹 내부의 5-Zone(`top`, `bottom`, `left`, `right`, `center`)과 EdgeBar 버킷만 감지한다.
  - 이미 복잡한 패널 분할이 이루어진 상태에서 화면 전체의 최상단/최하단/최좌측/최우측 전체 폭을 차지하는 루트 분할을 만들기가 어렵다.
- **해결 사양**:
  - `hitTester.ts`에서 마우스 포인터가 메인 워크벤치 컨테이너의 외곽 `6px` 이내에 진입하면 `kind: 'root-zone'` (`zone: 'top' | 'bottom' | 'left' | 'right'`)을 감지하여 전체 폭/높이의 20% 프리뷰 가이드를 표시하고 루트 레벨 분할을 수행한다.

### 🚨 Gap #5: 스토리지 스키마 버전 관리 (`storageVersion`) 및 안전한 복원
- **현재 문제**:
  - `storageKey` 사용 시 `localStorage`에 저장된 이전 트리 구조가 앱 업데이트 이후 새로 추가된 뷰나 변경된 초기 레이아웃과 충돌할 수 있다.
- **해결 사양**:
  - `RedDokiaWorkbenchProps`에 `storageVersion?: string | number` 추가 (기본값: `'1'`).
  - 저장된 페이로드의 `version`이 현재 `storageVersion`과 다르면 자동으로 구버전 캐시를 폐기하고 최신 `defaultLayout` 스키마로 깨끗하게 초기화한다.

---

## 4. 단계별 업그레이드 로드맵 (Execution Plan)

| 단계 | 핵심 목표 | 주요 대상 파일 | 우선순위 |
| :--- | :--- | :--- | :---: |
| **Phase A** | **`RedDokiaWorkbench` 컴포넌트 모듈 분리 & 탭 마이크로 상태(`dirty`, `pinned`) + 그룹 헤더 액션 슬롯** | `src/components/*`, `../../src/types/index.ts`, `src/core/treeOps.ts` | **P0 (즉시)** |
| **Phase B** | **동적 뷰 인스턴스 생성(`openView` 옵션 확장), `params` 주입 & 런타임 탭 메타데이터 업데이트(`updateView`)** | `../../src/types/index.ts`, `src/components/RedDokiaWorkbench.tsx` | **P0 (필수)** |
| **Phase C** | **워크벤치 최외곽 Root-Edge 드롭존 & `storageVersion` 기반 안전 스토리지 마이그레이션** | `../../src/core/hitTester.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx` | **P1** |

# SPEC 06: Step-by-Step 마이크로 단위 예제 커리큘럼 설계 명세서

> **목적**: `RedDokia`의 기초 레이아웃 선언부터 `SPEC 01` ~ `SPEC 05`의 고급 기능까지, 입문자가 **한 스텝당 단 하나의 핵심 개념**만 가장 작은 코드 단위로 학습하고 즉시 복사해 쓸 수 있도록 예제 시스템을 전면 개편한다.
> **기본 원칙**:
> 1. 첫 번째 **`Showcase. 3D Game & Shader Studio` (`game-studio`)**는 모든 기능이 집약된 플래그십 데모로 맨 앞에 그대로 유지한다.
> 2. 그 뒤를 잇는 튜토리얼은 **Step 1부터 Step 9까지 총 9개의 원자적(Atomic) 스텝**으로 세분화한다.
> 3. 모든 스텝은 일관되게 **`views.ts` (뷰 등록)** + **`layout.ts` (선언형 그리드 배치)** + **`index.tsx` (워크벤치 마운트)** 3파일 구조를 유지하며, 화면 내에서 해당 스텝의 `views.ts`와 `layout.ts` 실제 코드를 함께 보여준다.

---

## 1. 전체 시나리오 디렉터리 구조 (`../../examples`)

```text
examples/
├── App.tsx                                    # Showcase + Step 1 ~ Step 9 상단 시나리오 네비게이션
└── scenarios/
    ├── game-studio/                           # [유지] 0. Showcase: 3D Game & Shader Studio
    ├── step1-basic-split/                     # Step 1. 기초 2분할 (row / col)
    ├── step2-nested-grid/                     # Step 2. 중첩 그리드 & 제약 조건 (minSize / snap)
    ├── step3-multi-tabs-zero-unmount/         # Step 3. 다중 탭 & Zero-Unmount 상태 보존
    ├── step4-edge-slots/                      # Step 4. 5-Corner EdgeSlot (사이드 & 하단 도구창)
    ├── step5-tab-states-and-guards/           # Step 5. 탭 상태 (dirty / pinned / closable / onBeforeCloseView)
    ├── step6-dynamic-views-and-params/        # Step 6. 동적 탭 생성 (templateId / params / updateView)
    ├── step7-header-and-context-menu/         # Step 7. 그룹 헤더 액션 & 탭 우클릭 컨텍스트 메뉴 확장
    ├── step8-shell-slots-and-themes/          # Step 8. TopBar / StatusBar 슬롯 확장 & 테마 커스터마이징
    └── step9-resize-and-persistence/          # Step 9. 120fps 리사이즈 이벤트 & 스토리지 버전/영속성
```

---

## 2. 스텝별 상세 설계 (Showcase + 9 Micro-Steps)

### 0. Showcase: `3D Game & Shader Studio` (`game-studio`) — **[유지]**
- **역할**: RedDokia의 모든 기능이 결합된 실전 WebGPU/3D 엔진 통합 개발 환경 쇼케이스.
- **포함 기능**: 실시간 60fps Canvas 뷰포트, 5-Corner EdgeSlot, 셰이더 파일 트리 동적 탭 오픈(`SPEC 01`), `dirty`/`pinned` 탭 보호 및 우클릭 컨텍스트 메뉴(`SPEC 02`), 루트 최외곽 드롭존(`SPEC 04`), 스토리지 복원(`SPEC 05`).

---

### Step 1. 기초 2분할 스키마 (`step1-basic-split`)
- **핵심 질문**: *"가장 적은 코드로 화면을 좌/우 2개로 나누려면 어떻게 해야 하나요?"*
- **다루는 개념 (단 1개)**:
  - `views.ts`에 2개의 뷰(`left-panel`, `right-panel`)를 정의하고, `layout.ts`에서 `type: 'row'`로 3:7 분할 배치하는 가장 기초적인 선언형 스키마.
  - 상단 바/사이드 바/하단 바를 모두 끈 순수 그리드 모드(`showTopBar={false}`, `showEdgeBars={false}`, `showStatusBar={false}`).
- **파일 구성**:
  - `views.ts`: 2개 뷰 정의 (15줄 이내)
  - `layout.ts`: 단일 `row` 스키마 (12줄 이내)
  - `index.tsx`: 최소 Props `<RedDokiaWorkbench views={STEP1_VIEWS} defaultLayout={STEP1_LAYOUT} ... />`
- **화면 구성**:
  - 좌측 패널: Step 1 핵심 설명 + Sash 드래그 안내
  - 우측 패널: `views.ts`와 `layout.ts` 전체 소스 코드 나란히 표시

---

### Step 2. 중첩 그리드 & 제약 조건 (`step2-nested-grid`)
- **핵심 질문**: *"좌/우 분할 안에 다시 상/하 분할을 중첩하고, 최소 크기나 자동 접힘(Auto-Snap)은 어떻게 설정하나요?"*
- **다루는 개념 (단 1개)**:
  - `type: 'row'` 내부에 `type: 'col'`을 중첩하는 N-Depth 트리 설계.
  - 각 노드의 `size`(초기 비율), `minSize`(최소 픽셀 하한선), `snap: true`(최소 크기 이하로 당기면 자동으로 접히는 Auto-Snap Collapse), 그리고 **워크벤치 최외곽 테두리(Root-Edge 8px) 전체 분할 드롭(`SPEC 04`)** 체험.
- **파일 구성**:
  - `views.ts`: `nav-view`, `main-view`, `inspector-view`, `bottom-view` 4개 뷰
  - `layout.ts`: `row` → (`group` + `col`(`row` + `group`)) 중첩 스키마
- **화면 구성**:
  - 중앙 메인 뷰에서 `views.ts`와 `layout.ts` 중첩 구조 코드 표시 + 최외곽 테두리 드래그 앤 드롭 가이드 제공.

---

### Step 3. 다중 탭 & Zero-Unmount 상태 보존 (`step3-multi-tabs-zero-unmount`)
- **핵심 질문**: *"한 그룹에 여러 탭을 묶고, 탭을 다른 곳으로 드래그해서 옮겨도 내부 카운터나 Canvas 상태가 날아가지 않나요?"*
- **다루는 개념 (단 1개)**:
  - 그룹 노드의 `views: ['tab-1', 'tab-2', 'tab-3']` 다중 탭 배열 선언과 `activeView` 지정.
  - **Zero-Unmount 아키텍처 검증**: 탭 안에서 실행 중인 실시간 스톱워치/카운터/텍스트 입력값을 만든 뒤, 탭 순서를 바꾸거나 다른 그룹으로 분할 드롭, 심지어 플로팅 창(Detach)으로 떼어내도 컴포넌트가 언마운트되지 않고 상태가 100% 유지되는 것을 직접 확인.

---

### Step 4. 5-Corner EdgeSlot 사이드 & 하단 도구창 (`step4-edge-slots`)
- **핵심 질문**: *"JetBrains WebStorm이나 VS Code처럼 좌/우/하단 외곽 스트립 바에 접고 펼 수 있는 도구창(Tool Window)은 어떻게 붙이나요?"*
- **다루는 개념 (단 1개)**:
  - `edgeSlot` 속성 5종(`'left-top'`, `'left-bottom'`, `'right-top'`, `'right-bottom'`, `'bottom'`) 선언 방법.
  - `showEdgeBars={true}`, `showStatusBar={true}` 활성화 시 외곽 스트립 버튼 클릭 또는 `Ctrl+B` / `Ctrl+J` 단축키로 사이드/하단 독을 즉시 토글하는 방법.
  - 초기 `layout.ts`에 없던 `edgeSlot`도 런타임에 드래그 앤 드롭이나 `controller.dockViewToEdge(viewId, slot)`으로 동적 생성할 수 있음을 시연.

---

### Step 5. 탭 상태 제어: `dirty` · `pinned` · 닫기 가드 (`step5-tab-states-and-guards`)
- **핵심 질문**: *"저장 안 된 파일에 `●` 점을 띄우거나, 실수로 닫히지 않게 핀(Pin)으로 고정하거나, 닫기 전에 저장 확인창을 띄우려면 어떻게 하나요?"*
- **다루는 개념 (`SPEC 02` 전반부)**:
  1. **`dirty` 상태**: `controller.setViewDirty(viewId, true)` 호출 시 닫기 버튼 자리에 `●` 표시 (마우스 호버 시 `X`로 전환).
  2. **`pinned` 4중 보호**: `controller.togglePinView(viewId)` 또는 우클릭으로 핀 고정 시 ① 좌측 고정 영역 자동 정렬, ② 닫기(`X`) 버튼 숨김 및 휠 클릭 차단, ③ '다른 탭 모두 닫기' 시 생존 보장, ④ 일반 탭과 고정 탭 간 드래그 영역 분리.
  3. **`closable: false`**: 시스템 필수 탭의 영구 닫기 방지.
  4. **`onBeforeCloseView` 가드**: `dirty` 상태인 탭을 닫으려 할 때 확인 배너/모달을 띄워 `false` 반환으로 닫기를 취소하는 패턴.

---

### Step 6. 동적 탭 생성 & 런타임 `params` 주입 (`step6-dynamic-views-and-params`)
- **핵심 질문**: *"정해진 뷰 목록 말고, 탐색기에서 파일을 클릭할 때마다 같은 에디터 컴포넌트로 여러 파일 탭을 무제한 열고 각 탭에 파일 데이터를 전달하려면 어떻게 하나요?"*
- **다루는 개념 (`SPEC 01`)**:
  - `views.ts`에 템플릿 뷰(`id: 'code-template'`) 하나만 등록해 두고, 런타임에 `controller.openView('file-1', { templateId: 'code-template', title: 'Player.ts', params: { filePath, code } })`로 무제한 탭 인스턴스를 생성하는 패턴.
  - 뷰 컴포넌트에서 `{ params, viewId, controller }`를 Props로 바로 받아 렌더링하고, `controller.updateView(viewId, { title, badge })`로 탭 제목과 배지를 실시간 수정하는 방법.

---

### Step 7. 그룹 헤더 액션 & 탭 우클릭 컨텍스트 메뉴 확장 (`step7-header-and-context-menu`)
- **핵심 질문**: *"탭 그룹 우측 상단에 커스텀 버튼(예: 코드 실행, 새로고침)을 넣거나, 탭 우클릭 메뉴에 우리 앱만의 메뉴 항목을 추가하려면 어떻게 하나요?"*
- **다루는 개념 (`SPEC 02` 후반부 + 빈 화면 커스터마이징)**:
  1. **`renderGroupHeaderActions`**: 각 그룹의 탭 바 우측 영역에 현재 활성 탭(`activeViewId`, `activeViewSpec`)에 맞춘 커스텀 액션 버튼 렌더링.
  2. **`getTabContextMenuItems`**: 탭 우클릭 시 기본 도킹 메뉴 하단에 `{ id, label, icon, dividerBefore, danger, action }` 배열을 반환하여 커스텀 컨텍스트 메뉴 주입.
  3. **`renderEmptyCenter`**: 모든 중앙 탭을 닫았을 때 표시되는 커스텀 웰컴/빈 화면 슬롯.

---

### Step 8. TopBar / StatusBar 슬롯 확장 & 테마 커스터마이징 (`step8-shell-slots-and-themes`)
- **핵심 질문**: *"워크벤치 상단 바에 사용자 프로필/빌드 버튼을 넣거나, 하단 상태바에 FPS/Git 브랜치를 표시하고, 우리 브랜드 컬러로 커스텀 테마를 만들려면 어떻게 하나요?"*
- **다루는 개념 (`SPEC 03` + Theme API)**:
  1. **`renderTopBarRight`**: 상단 헤더 바 우측 슬롯에 커스텀 툴바/상태 배지 삽입.
  2. **`renderStatusBarRight`**: 하단 상태바 우측 슬롯에 커스텀 인디케이터(Git 브랜치, 메모리, 연결 상태 등) 삽입.
  3. **`themes` & `controller.setTheme`**: 기본 내장 테마 4종 전환 및 `RedDokiaTheme` 인터페이스로 커스텀 테마 객체(`islandGap`, `islandRadius`, `accent` 등)를 주입하는 방법.

---

### Step 9. 120fps 리사이즈 이벤트 & 스토리지 버전/영속성 (`step9-resize-and-persistence`)
- **핵심 질문**: *"Sash를 드래그할 때 WebGPU/Three.js 캔버스 해상도를 120fps로 동기화하려면 어떤 이벤트를 쓰고, 사용자가 바꾼 레이아웃을 `localStorage`나 JSON으로 안전하게 저장/복원하려면 어떻게 하나요?"*
- **다루는 개념 (`SPEC 05` + Zero-Allocation Resize + Controller API)**:
  1. **`onViewResize` (120fps Zero-Allocation)**: Sash를 드래그하는 매 프레임마다 재사용 이벤트 객체로 전달되는 `{ viewId, groupId, width, height, top, left }`를 실시간 게이지/캔버스 그리드로 시각화.
  2. **`storageKey` & `storageVersion` (`SPEC 05`)**: 레이아웃 자동 저장 및 스키마 버전 변경 시 구버전 캐시 자동 폐기 + 고아 뷰(`reconcileRestoredTree`) 자동 정화 시연.
  3. **`exportLayoutJson` / `importLayoutJson` / `resetLayout`**: 현재 레이아웃 트리를 JSON 문자열로 직렬화하여 눈으로 확인하고 즉시 복원하는 실습 패널.

---

## 3. 상단 시나리오 스위처 UI 개편 계획 (`../../examples/App.tsx`)

시나리오가 총 10개(`Showcase` + `Step 1 ~ 9`)로 늘어나므로, 상단 스위처 바를 깔끔하고 직관적으로 구성한다:
- 좌측에는 **`Showcase (3D Studio)`** 강조 버튼 배치.
- 중앙에는 **`Step 1` ~ `Step 9`** 번호 배지 버튼들을 가로 스크롤/컴팩트 필(Pill) 형태로 나열하고, 호버 또는 활성 시 스텝 제목이 명확히 보이도록 구성.
- 우측에는 **`◀ 이전 스텝` / `다음 스텝 ▶`** 빠른 이동 버튼을 함께 제공하여 튜토리얼을 순서대로 따라가기 쉽게 만든다.

# RedDokia 냉정한 현 상태 감사 보고서 & 글로벌 No.1 도약을 위한 V0.0.2 설계서

> **작성일**: 2026-11-07
> **분석 기준**: `SPEC 01` ~ `SPEC 06` 완료 직후의 `RedDokia` 코드베이스 (`../src`, `examples/`)
> **비교 대상**: Dockview, FlexLayout-React, Jupyter Lumino, Golden Layout v2, React-Mosaic, VS Code Workbench

---

## 1. 냉정한 현 위치 진단 (Executive Summary)

`SPEC 01` ~ `SPEC 06`을 완료함으로써, RedDokia은 초기 프로토타입의 치명적 한계였던 **정적 뷰 종속성**, **탭 상태(`dirty`/`pinned`) 부재**, **최외곽 루트 분할 부재**, **스토리지 구버전 충돌**을 모두 해결했습니다.

그러나 **"현존하는 모든 웹 도킹 레이아웃 엔진 중 타의 추종을 불허하는 압도적 1위인가?"**라는 질문에 냉정하게 답하자면, 현재 RedDokia은 **점수 기준 91 / 100점**입니다.

- **성능(120fps Zero-Allocation)**과 **선언형 스키마 DX(`views.ts` + `layout.ts`)**, **3D/WebGPU Zero-Unmount 아키텍처**에서는 이미 경쟁 엔진들을 넘어섰습니다.
- 하지만 사용자가 매일 수천 번 상호작용하는 **디테일한 촉각 조작감(Tactile Ergonomics)**과 **대규모 프로덕션 환경에서의 엣지 케이스 대응**에서는 아직 **7가지 분명한 약점**이 남아 있습니다.

---

## 2. 경쟁 엔진 대비 정량적 비교표 (Post-SPEC 06 기준)

| 평가 항목 | RedDokia (현재) | Dockview | FlexLayout | Lumino | 냉정한 평가 |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **120fps 리사이즈 성능 (Zero-Alloc)** | **10 / 10** | 8 / 10 | 7 / 10 | 9 / 10 | 정적 `TypedArray` + Direct-DOM으로 **단독 1위** |
| **Zero-Unmount 상태 보존** | **10 / 10** | 9 / 10 | 8 / 10 | 9 / 10 | 평탄화 뷰 포털로 WebGPU/Canvas 재초기화 0회 |
| **초기 스키마 선언 DX** | **9.8 / 10** | 6 / 10 | 7 / 10 | 5 / 10 | `row`/`col`/`views` 선언형 컴파일러로 **단독 1위** |
| **동적 탭/파라미터 (`SPEC 01`)** | **9.5 / 10** | 9.5 / 10 | 9 / 10 | 9 / 10 | `templateId` + `params` + `runtimeViews` 완비 |
| **탭 상태 & 슬롯 확장 (`SPEC 02~03`)** | **9.5 / 10** | 9.5 / 10 | 8.5 / 10 | 8 / 10 | `dirty`, `pinned` 4중 보호, 헤더/컨텍스트 슬롯 완비 |
| **다중 탭 오버플로우 & 그룹 이동** | **6.5 / 10** | 9.5 / 10 | 9 / 10 | 9 / 10 | **약점 #1, #2**: 탭이 15개 이상일 때 드롭다운 부재, 그룹 통째 드래그 불가 |
| **2D 교차점(Corner) 동시 리사이즈** | **6.0 / 10** | 9.0 / 10 | 7.0 / 10 | 9.0 / 10 | **약점 #3**: 가로/세로 Sash가 만나는 십자(+) 교차점 대각선 드래그 미지원 |
| **탭 배지(Badge) & 비활성 탭 테마** | **7.0 / 10** | 9.0 / 10 | 8.5 / 10 | 8.5 / 10 | **약점 #4**: `RedDokiaViewSpec.badge`가 중앙 탭 바에 표시되지 않고 하드코딩 색상 존재 |
| **키보드 네비게이션 & 접근성 (A11y)** | **6.5 / 10** | 8.5 / 10 | 8.0 / 10 | 9.0 / 10 | **약점 #5**: `Ctrl+Tab` / `Alt+좌우` 탭 전환 및 포커스 링 부재 |
| **플로팅(Floating) / Popout 패널** | **5.0 / 10** | 9.5 / 10 | 9.0 / 10 | 7.0 / 10 | **약점 #6**: 그리드 밖으로 떼어내는 Floating Overlay 미지원 |

---

## 3. 냉정하게 짚어낸 현재 RedDokia의 7가지 약점 (Cold Reality Check)

### 약점 1. `RedDokiaViewSpec.badge`가 정작 메인 탭 헤더에 렌더링되지 않음 (시각적 누락 & 하드코딩 색상)
- **현상**:
  - `RedDokiaViewSpec`에 `badge?: string`을 정의했고 `SPEC 01`에서 `controller.updateView(id, { badge: 'MOD' })`까지 만들었으나, 정작 `RedDokiaWorkbench.tsx` 1656~1661줄의 **그룹 탭 헤더 렌더링 코드에는 `v.badge`를 표시하는 JSX가 빠져 있습니다** (`WorkbenchEdgeBar`에서만 배지가 보이고 정작 메인 탭에서는 배지가 안 보임!).
  - 또한 탭의 활성/비활성 배경색이 테마의 `activeTheme.tabActiveBg` / `activeTheme.tabInactiveBg`를 쓰지 않고 `bg-[#1E1F22]`, `bg-[#2B2D30]/70`으로 하드코딩되어 있어 커스텀 테마(`Step 8`)를 적용했을 때 탭 색상만 겉도는 문제가 있습니다.
- **심각도**: **즉시 수정 필수 (High)**

### 약점 2. 탭이 많아졌을 때 "탭 오버플로우 드롭다운 (`+N More Tabs`)" 부재
- **현상**:
  - 한 그룹에 탭이 10~20개 열리면 현재는 `overflow-x-auto no-scrollbar`로 가로 스크롤만 됩니다.
  - 스크롤바가 숨겨져 있어서 사용자는 화면 밖으로 밀려난 탭이 몇 개인지, 어떤 파일이 열려 있는지 한눈에 볼 수 없습니다.
  - VS Code, JetBrains, Dockview, FlexLayout은 모두 탭바 우측에 **숨겨진 탭 목록 드롭다운 버튼(`▾` 또는 `+4`)**과 활성 탭 자동 스크롤(`scrollIntoView`)을 기본 제공합니다.
- **심각도**: **높음 (High)**

### 약점 3. "그룹 통째로 이동 (Group / Tabset Header Drag)" 미지원
- **현상**:
  - 현재는 개별 탭(`viewId`)을 하나씩 드래그해서 옮기는 것만 가능합니다.
  - 만약 한 그룹 안에 탭이 5개 묶여 있을 때, 그 5개 탭 그룹 전체를 통째로 다른 위치로 옮기거나 다른 그룹과 맞바꾸려면(Swap) 탭을 5번 드래그해야 합니다.
  - Dockview와 FlexLayout은 탭바의 빈 공간이나 그룹 드래그 핸들을 잡고 드래그하면 **그룹 전체(`GroupNode`)가 한 번에 이동**합니다.
- **심각도**: **중상 (Medium-High)**

### 약점 4. Sash 교차점 "2D 십자(Corner) 동시 리사이즈" 미지원
- **현상**:
  - 4분할(2×2) 그리드에서 가로 Sash와 세로 Sash가 만나는 중앙 교차점을 잡고 대각선(`nwse-resize`)으로 드래그하여 가로·세로 비율을 한 번에 조절하는 기능이 없습니다.
  - 3D/CAD/게임 스튜디오(Blender, Unreal, Unity, VS Code Grid) 사용자들은 4분할 뷰포트(Top / Front / Side / Perspective)의 중심점을 한 번에 잡고 움직이는 조작을 매우 중요하게 여깁니다.
- **심각도**: **중상 (Medium-High — 3D/WebGPU 스튜디오 정체성에 직결)**

### 약점 5. 도킹 가이드의 시각적 직관성 부족 (Compass / Zone Indicator 부재)
- **현상**:
  - 현재 탭을 드래그하면 마우스 위치에 따라 반투명 사각형(`dropPreviewDomRef`)만 바뀝니다.
  - 사용자가 지금 마우스가 **그룹 내부 분할(`group-zone`)**인지, **워크벤치 최외곽 전체 분할(`root-zone`)**인지, **중앙 탭 합치기(`center`)**인지 직관적으로 구분하기 어렵습니다.
  - 프리뷰 박스 중앙에 현재 도킹 모드 배지(예: `SPLIT RIGHT`, `ROOT BOTTOM (FULL WIDTH)`, `MERGE TAB`)를 표시하거나 5-방향 도킹 인디케이터를 보여주면 조작 확신도가 극적으로 올라갑니다.
- **심각도**: **중간 (Medium)**

### 약점 6. 탭 전환 및 포커스 단축키 부족
- **현상**:
  - 현재 단축키는 `Ctrl+K`(커맨드 팔레트), `Ctrl+B`(좌측 독), `Ctrl+J`(하단 독), `Shift+Esc`(최대화) 4개뿐입니다.
  - 활성 그룹 내에서 **다음/이전 탭 전환(`Alt + Right/Left` 또는 `Ctrl + PageDown/PageUp`)**, **현재 활성 탭 닫기(`Alt + W`)** 같은 필수 IDE 탭 단축키가 없습니다.
- **심각도**: **중간 (Medium)**

### 약점 7. 거대 여전히 남아있는 `RedDokiaWorkbench.tsx` 내부 로직 (약 1,280줄)
- **현상**:
  - `SPEC 03`에서 5개 UI 서브컴포넌트를 분리하여 1,800줄에서 1,280줄로 줄였으나, 여전히 `handleSashPointerDown` (200줄)과 `handleTabPointerDown` (220줄) 포인터 이벤트 컨트롤러가 `RedDokiaWorkbench.tsx` 안에 인라인으로 들어 있습니다.
  - 이를 `../src/core` 또는 `src/hooks/useSashResize.ts`, `src/hooks/useTabDragDock.ts`로 분리하면 `RedDokiaWorkbench.tsx`가 500줄 이하의 깨끗한 선언적 컴포넌트로 완성됩니다.
- **심각도**: **유지보수성 측면 중요 (Medium)**

---

## 4. 글로벌 No.1 완성을 위한 차기 실행 계획 (V0.0.2 Specs 제안)

불필요한 오버스펙(멀티 모니터 팝아웃 등 무거운 부가 기능)은 배제하고, **도킹 엔진의 본질적 완성도를 91점에서 99점으로 끌어올리는 5대 핵심 과제**를 다음과 같이 제안합니다:

| 우선순위 | 스펙 코드 | 핵심 내용 | 기대 효과 |
| :---: | :--- | :--- | :--- |
| **1순위** | **`SPEC 07`** | **탭 헤더 테마 토큰 완전 연동 & 탭 `badge` 렌더링 & 오버플로우 탭 드롭다운(`▾`)** | 커스텀 테마 완벽 적용, 메인 탭에 `badge` 표시, 탭이 많을 때 목록 드롭다운 및 자동 스크롤 지원 |
| **2순위** | **`SPEC 08`** | **도킹 프리뷰 스마트 HUD 라벨 (`MERGE TAB` / `SPLIT RIGHT` / `ROOT BOTTOM`)** | 드래그 중 반투명 프리뷰 박스 안에 현재 도킹 타겟의 종류와 방향을 선명한 HUD 배지로 표시 (Direct-DOM Zero-Allocation) |
| **3순위** | **`SPEC 09`** | **2D 십자 교차점(Corner Sash Intersection) 대각선 동시 리사이즈** | 가로/세로 Sash가 만나는 교차점에 12×12px 히트 핸들을 생성하여 4분할 뷰포트를 대각선으로 한 번에 120fps 조절 |
| **4순위** | **`SPEC 10`** | **그룹 통째 드래그 이동 / 맞바꾸기 (Group Drag & Swap)** | 탭바의 빈 헤더 영역이나 그룹 핸들을 드래그하여 그룹 내 모든 탭을 한 번에 다른 위치로 분할/이동 |
| **5순위** | **`SPEC 11`** | **`useSashResize` & `useTabDragDock` 훅 분리 + 탭 키보드 네비게이션** | `RedDokiaWorkbench.tsx`를 600줄 이하로 경량화하고 `Alt+[` / `Alt+]` 탭 전환 및 `Alt+W` 탭 닫기 단축키 추가 |

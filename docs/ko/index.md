# RedDokia 개요

**RedDokia(`reddokia`)**는 웹 IDE, 3D/WebGPU 스튜디오, 데이터 분석 대시보드, 트레이딩 터미널을 위한 **멀티 프레임워크 도킹 레이아웃 엔진**입니다.

단 하나의 선언형 스키마와 제로 의존성(Zero-Dependency) 코어 DOM 엔진 위에서 **React · Vue 3 · Svelte 5 · Vanilla TS/JS** 4대 환경을 모두 네이티브 문법 그대로 지원합니다.

| 프레임워크 | 패키지 엔트리 | 메인 컴포넌트 / 팩토리 | 순수 그리드 전용 |
| :--- | :--- | :--- | :--- |
| **React 18 / 19** | `reddokia/react` | `<RedDokia />` | `<RedDokiaGrid />` |
| **Vue 3** | `reddokia/vue` | `<RedDokia />` | `<RedDokiaGrid />` |
| **Svelte 4 / 5** | `reddokia/svelte` | `<RedDokia />` / `use:redDokia` | `<RedDokiaGrid />` / `use:redDokiaGrid` |
| **Vanilla TS / JS** | `reddokia` | `createRedDokia(el, options)` | `createRedDokiaGrid(el, options)` |

> **<a href="../../examples/" target="_blank" rel="noopener">라이브 플레이그라운드 열기 ↗</a>** — 2종의 프로덕션 쇼케이스와 30단계 인터랙티브 예제를 React · Vue · Svelte · Vanilla 4대 런타임으로 즉시 전환하며 실행할 수 있습니다.

---

## 왜 RedDokia인가? (3대 핵심 가치)

### 1. Zero-Unmount 뷰 상태 영구 보존
패널을 드래그하여 분할(Split)하거나, 탭 그룹을 합치거나, 화면 위 플로팅 창(Floating Window) 또는 세컨드 모니터 브라우저 팝아웃 창(`window.open`)으로 분리해도 **실제 패널 DOM 호스트(`hostEl`)와 컴포넌트 인스턴스는 절대 언마운트되지 않습니다.**
- WebGPU / WebGL / Three.js `<canvas>` 컨텍스트 유지
- Monaco / CodeMirror 에디터 커서 및 Undo 스택 보존
- 비디오 플레이어 재생 위치 및 터미널 스크롤 버퍼 유지

### 2. 허들 없는 선언형 레이아웃 & 스마트 자동 배치
복잡한 중첩 트리를 처음부터 작성할 필요가 없습니다.
- **뷰만으로 자동 배치**: 각 뷰에 `defaultSlot: 'left' | 'center' | 'right' | 'bottom'`만 지정하면 `defaultLayout`을 생략해도 자동으로 IDE 워크스페이스가 구성됩니다.
- **평면 영역 축약 문법(Zone Map Shorthand)**: `{ left: ['explorer'], center: ['editor'], right: ['inspector'], bottom: ['terminal'] }` 한 줄로 4영역 레이아웃을 선언할 수 있습니다.
- **다단계 분할 트리(`RedDokiaSplitSchema`)**: 무제한 N-Way 중첩 분할, 고정 크기(`fixed`), 최소/최대 픽셀 제약, 2D 교차점 리사이즈까지 완벽히 제어할 수 있습니다.

### 3. Zero-Config 스타일 & 올인원 워크벤치 쉘
- 별도의 CSS 파일을 수동으로 설정하지 않아도 모듈 import 시점에 `.reddokia-root` 스코프 스타일이 자동 주입됩니다.
- 상단 메뉴/커맨드 바(`TopBar`), 좌·우·하단 5-Slot 사이드 독(`EdgeBar`) 및 슬라이드 오버 드로어(`Drawer`), 커맨드 팔레트(`Ctrl/Cmd+K`), 50단계 레이아웃 타임머신(`Undo/Redo`), `localStorage` 자동 저장(`storageKey`)이 기본 내장되어 있습니다.

---

## 10초 컴포넌트 선택 가이드: `<RedDokia />` vs `<RedDokiaGrid />`

도입하려는 화면의 성격에 따라 두 컴포넌트 중 하나를 선택하세요. 사용하는 Props(`views`, `defaultLayout` 등)와 컨트롤러 API는 **100% 동일**합니다.

| 구분 | `<RedDokia />` (`createRedDokia`) | `<RedDokiaGrid />` (`createRedDokiaGrid`) |
| :--- | :--- | :--- |
| **용도** | **전체 애플리케이션 쉘 (Full Workbench)** | **기존 웹앱 내부의 분할 영역 (Pure Split Grid)** |
| **상단 툴바 (`showTopBar`)** | 기본 표시 (`true`) | 기본 숨김 (`false`) |
| **좌·우 엣지 바 (`showEdgeBars`)** | 기본 표시 (`true`) | 기본 숨김 (`false`) |
| **하단 상태바 (`showStatusBar`)** | 기본 표시 (`true`) | 기본 숨김 (`false`) |
| **추천 시나리오** | 웹 IDE, 3D 에디터, 독립형 데스크톱급 웹 워크스페이스 | 이미 자체 GNB/사이드바가 있는 앱의 메인 컨텐츠 영역 내부 |

---

## 가이드 로드맵

처음 도입하신다면 아래 순서대로 문서를 따라가세요. 모든 코드 예제는 **React · Vue 3 · Svelte 5 · Vanilla TS** 4개 탭을 동시에 제공합니다.

1. **[3분 빠른 시작 (Quick Start)](./guide/quick-start.md)** — 설치, 부모 컨테이너 높이 규칙, 10줄 자동 레이아웃부터 실무 4-File 표준 아키텍처까지 바로 실행합니다.
2. **[실전 레이아웃 레시피 (Layout Recipes)](./guide/layout-recipes.md)** — 평면 영역 축약 문법과 2단/3컬럼/4영역 IDE/2×2 대시보드 스키마를 복사해 바로 적용합니다.
3. **[패널 작성 & 상태 공유 (Panels & State Sharing)](./guide/panels-and-state.md)** — 패널 간 상태 공유(Context/Pinia/Runes/Params), 동적 탭 생성, 닫기 방지 모달(`onBeforeCloseView`), 120fps 리사이즈 콜백을 다룹니다.
4. **[엣지 드로어 · 플로팅 · 팝아웃 (Docking, Drawers & Pop-out)](./guide/docking-and-windows.md)** — 외곽 5-슬롯 사이드바, 슬라이드 오버 드로어, 플로팅 창, 멀티 모니터 팝아웃 창을 구성합니다.
5. **[쉘 · 탭 · 메뉴 커스터마이징 (Custom Slots, Tabs & Menus)](./guide/custom-slots-and-menus.md)** — 빈 중앙 화면, 상단/하단 바 슬롯, 커스텀 탭, 그룹 헤더 액션, 우클릭 메뉴, 커맨드 팔레트, 57종 내장 아이콘을 커스터마이징합니다.
6. **[컨트롤러 · 자동 저장 · 테마/다국어 (Controller, Persistence & Theming)](./guide/controller-and-theming.md)** — 외부 버튼 제어(`openView`, `applyPreset`), `localStorage` 자동 저장 및 JSON 스냅샷, 커스텀 테마 토큰과 한/영 로케일을 제어합니다.
7. **[TypeDoc API 레퍼런스](./api/index.md)** — 전체 인터페이스, 타입 별칭, 컨트롤러 메서드의 상세 명세를 확인합니다.

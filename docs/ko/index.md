# 개요 (Overview)

`RedDokia`(`reddokia`)는 분할 뷰, 탭 그룹, 사이드 드로어, 플로팅 창, 외부 브라우저 팝아웃 창을 지원하는 유니버설 웹 워크벤치 도킹 레이아웃 엔진(**Vanilla JS/TS `reddokia`, React `reddokia/react`, Vue 3 `reddokia/vue`, Svelte `reddokia/svelte`**)입니다. 패널을 분할하거나 다른 창으로 옮겨도 뷰 컴포넌트가 다시 마운트되지 않으므로 3D 캔버스, 코드 에디터, 터미널, Iframe 상태를 그대로 유지한 채 멀티 패널 작업 공간을 구성할 수 있습니다.

---

## 주요 특징

- **마운트 상태 유지 (Zero-Unmount Portals)**: 모든 뷰는 단일 포털 호스트 계층에 마운트됩니다. 그룹 분할, 드래그 이동, 플로팅 분리, 브라우저 팝아웃 전환 중에도 DOM 노드와 React 상태가 초기화되지 않습니다.
- **중앙 작업 영역 보호 (`centerStage`)**: 일반 탭 그룹은 마지막 탭이 닫히면 자동으로 정리되지만, `centerStage: true`로 지정된 중심 영역은 탭이 모두 닫혀도 레이아웃을 유지하고 빈 화면 UI(`renderEmptyCenter`)를 표시합니다.
- **저지연 리사이징 & 정밀 제약**: 드래그 중 React 리렌더링을 건너뛰고 DOM 좌표를 직접 갱신하며, 축별 최소·최대 크기(`minWidth`, `maxWidth`, `minHeight`, `maxHeight`), 고정 폭(`fixed`), 스냅 접기(`snap`)를 지원합니다.
- **격리된 스코프 스타일**: 컴포넌트 import 시 `.reddokia-root` 내부로만 적용되는 스타일과 CSS 변수(`--rd-*`)가 자동 주입되므로 별도의 CSS 설정이 필요하지 않고 호스트 앱 스타일과 충돌하지 않습니다.

---

## 어떤 컴포넌트를 사용해야 하나요?

프로젝트 성격에 따라 두 가지 최상위 컴포넌트 중 하나를 선택하세요. 두 컴포넌트 모두 동일한 `views`, `defaultLayout`, `RedDokiaController` API를 공유합니다.

| 구분 | `<RedDokia />` | `<RedDokiaGrid />` |
| :--- | :--- | :--- |
| **추천 용도** | 독립형 웹 IDE, 3D 스튜디오, 데이터 분석 도구 등 **전체 작업 공간** 구축 | 이미 자체 헤더·네비게이션이 있는 앱 내부에 **분할 도킹 영역만 삽입** |
| **상단 바 (`showTopBar`)** | 기본 표시 (`View` / `Layout` 메뉴, 실행 취소, 검색 바 포함) | 기본 숨김 (`false`) |
| **좌·우 사이드 레일 (`showEdgeBars`)** | 기본 표시 (`left-top`, `left-bottom`, `right-top`, `right-bottom` 토글 레일) | 기본 숨김 (`false`) |
| **하단 상태바 (`showStatusBar`)** | 기본 표시 (`bottom` 슬롯 토글 및 활성 패널 정보 포함) | 기본 숨김 (`false`) |
| **플로팅 · 팝아웃 · 커맨드 팔레트** | 지원 | 지원 |

---

## 문서 길잡이

처음 도입한다면 **[설치 및 빠른 시작](./guide/quick-start)**부터 순서대로 살펴보세요. 특정 기능을 찾고 있다면 아래 주제로 바로 이동할 수 있습니다.

- **레이아웃 구성**: [분할 그리드 & 크기 제약](./guide/splits-and-constraints) · [패널 뷰 & 탭 제어](./guide/views-and-tabs) · [사이드 슬롯 & 드로어](./guide/edge-slots-and-drawers) · [플로팅 & 멀티 모니터 팝아웃](./guide/floating-and-popout)
- **확장 및 상태 제어**: [워크벤치 쉘 & 커맨드](./guide/workbench-shell) · [컨트롤러 · 저장 · 리사이즈](./guide/controller-and-persistence) · [테마 & 다국어](./guide/theming-and-i18n) · [단축키 & 접근성](./guide/shortcuts-and-a11y)
- **심화 및 명세**: [엔진 아키텍처](./guide/architecture) · [API 레퍼런스 (TypeDoc)](./api/)
- **동작 예제**: 브라우저에서 32개 예제의 실제 동작과 소스 코드를 함께 확인하려면 <a href="../../examples/" target="_blank" rel="noopener">라이브 예제 플레이그라운드 ↗</a>를 열어보세요.

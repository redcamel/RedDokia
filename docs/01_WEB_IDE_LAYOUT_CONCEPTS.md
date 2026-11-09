# 1. 웹 IDE 레이아웃 핵심 개념 (Web IDE Layout Concepts)

`RedDokia` (`reddokia`)은 JetBrains WebStorm(New UI Islands)과 VS Code의 장점만을 결합하여 설계된 차세대 웹 워크벤치 도킹 레이아웃 프레임워크입니다.

---

## 1.1 Protected CenterStage (중앙 스테이지 보호 불변성)

일반적인 재귀적 스플릿 그리드(Split Grid) 라이브러리들은 중앙 편집기 탭을 모두 닫거나 사이드바 Sash를 끝까지 밀면 중앙 작업 공간이 사라져버리는 치명적인 UX 문제를 겪습니다.

`RedDokia`은 트리 스키마 레벨에서 이를 해결합니다:

- **`isCenterStage: true` (`SplitNode`)**: 중앙 편집기 영역을 감싸는 보호 컨테이너입니다.
- **`isCenterRootGroup: true` (`GroupNode`)**: 모든 문서 탭(`views`)이 닫혀도 트리에서 자동 제거(`prune`)되지 않으며, 빈 스테이지 안내 화면(`renderEmptyCenter`)을 유지합니다.
- **Snap-to-Close 방어**: 인접한 도구 패널에서 Sash를 중앙 쪽으로 강하게 드래그하더라도 중앙 스테이지의 `minSize`가 항상 최우선으로 보호됩니다.

---

## 1.2 IntelliJ 4-Corner + Bottom EdgeBar 시스템

단순히 좌/우/하단 3개 영역만 나누는 것을 넘어, JetBrains IDE의 **4-Corner Split Tool Window** 개념을 완벽히 구현했습니다.

| EdgeSlot 식별자 | 위치 | 대표 활용 패널 |
| :--- | :--- | :--- |
| `'left-top'` | 좌측 상단 | 파일 탐색기(Explorer), 소스 제어(Git SCM), 씬 계층구조 |
| `'left-bottom'` | 좌측 하단 | AST 구조 아웃라인(Structure), 레이어 트리 |
| `'right-top'` | 우측 상단 | AI 어시스턴트, 엔티티/머티리얼 인스펙터 |
| `'right-bottom'` | 우측 하단 | 레이아웃 JSON 인스펙터, 실시간 응답 뷰어 |
| `'bottom'` | 중앙 하단 | 통합 터미널(xterm.js), 에셋 브라우저, 렌더 통계 콘솔 |

- 사용자는 어떤 탭이든 드래그하여 좌/우/하단 EdgeBar 슬롯 위에 드롭함으로써 즉시 도구 창(Tool Window)으로 전환할 수 있습니다.
- 탭 드래그 세션 중에는 좌/우 EdgeBar 버킷(`.rd-edgebar__bucket--droppable`)과 하단 StatusBar의 `Bottom` 버튼(`.rd-statusbar__bottom-btn--droppable`)에 점선 드롭 슬롯 가이드라인이 자동 표시되며, 상/하단 버킷 중 한쪽이 비어 있을 때는 불필요한 중앙 구분선(`.rd-edgebar__sep`)을 숨겨 깔끔한 외관을 유지합니다 (`SPEC 72, 73`).
- 각 Edge 슬롯은 그리드 고정 분할(Grid Push) 모드와 오버레이 서랍(Slide-Over Drawer) 모드로 즉시 전환할 수 있으며, Slide-Over Drawer는 활성화 시에도 고유의 Teal 시맨틱 보더(`--rd-accent-teal`)와 활성 탭 액센트를 유지하고 배경 크롬(`z-28`)과 헤더/리사이즈 핸들(`z-30+`)이 분리되어 뷰 콘텐츠(`z-29`)에 가려지지 않습니다 (`SPEC 34, 72, 73, 75`).
- 좌/우 EdgeBar 버튼과 하단 StatusBar의 `Bottom` 버튼에는 해당 슬롯이 Slide-Over Drawer 모드일 때 Teal 인디케이터와 코너 도트(`.rd-edgebar__drawer-dot`, `.rd-statusbar__drawer-dot`)가 표시되며, 좌/우 EdgeBar 레일 아이콘(`.rd-edgebar__btn`)과 하단 탭 버튼(`.rd-statusbar__bottom-tab`) 모두에 각 뷰의 `badge` 카운트 및 `dirty` 도트, 그리고 `aria-label`/`aria-expanded`/`aria-pressed` 접근성 속성이 일관되게 렌더링됩니다 (`SPEC 74, 75, 76, 77`).

---

## 1.3 5-Zone 드래그 앤 드롭 분할 도킹

임의의 그룹 위에서 탭을 드래그하면 마우스 포인터의 상대 위치에 따라 5가지 도킹 존(`DockZone`)이 실시간으로 감지됩니다.

- **`'center'` (중앙 50% 영역)**: 대상 그룹의 탭 바에 탭을 병합합니다.
- **`'left'` / `'right'` (좌/우 25% 가장자리)**: 대상 그룹을 가로(`horizontal`) 2분할하여 새 그룹을 생성합니다.
- **`'top'` / `'bottom'` (상/하 25% 가장자리)**: 대상 그룹을 세로(`vertical`) 2분할하여 새 그룹을 생성합니다.

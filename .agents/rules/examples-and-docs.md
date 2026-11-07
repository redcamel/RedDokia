# RedDokia Examples & Documentation Rules

## 1. Showcase + 9-Step Micro-Tutorial Structure (`../../examples/scenarios`)
- `../../examples/scenarios` 하위는 처음 접속하자마자 RedDokia의 완성형 위력을 보여주는 **대표 쇼케이스 (`game-studio`)**를 제일 먼저 보여주고, 이어서 한 스텝당 단 하나의 핵심 개념만 가장 작은 코드 단위로 학습할 수 있는 **Step 1 ~ Step 9 마이크로 튜토리얼 시나리오 (`SPEC 06`)**로 구성한다:
  0. `../../examples/scenarios/game-studio`: **Showcase. 3D Game & Shader Studio** (기본 활성 시나리오 — WebGPU/3D 뷰포트 + WGSL 셰이더 에디터 + 동적 파일 트리 + 인스펙터 + 에셋 브라우저 통합 쇼케이스)
  1. `../../examples/scenarios/step1-basic-split`: **Step 1. 기초 2분할 & 미니멀 쉘** (`type: 'row'` 최소 스키마 및 `showTopBar={false}` 순수 그리드 모드)
  2. `../../examples/scenarios/step2-nested-grid`: **Step 2. 중첩 그리드 & 최외곽 Root-Edge 분할** (`row` × `col` 중첩, `minSize`/`snap: true`, `SPEC 04` 최외곽 8px 전체 분할 드롭)
  3. `../../examples/scenarios/step3-multi-tabs-zero-unmount`: **Step 3. 다중 탭 & Zero-Unmount 상태 보존** (다중 탭 그룹 선언 및 탭 분할/이동 시 React 로컬 상태 유지 검증)
  4. `../../examples/scenarios/step4-edge-slots`: **Step 4. 5-Corner EdgeSlot 사이드 & 하단 독** (`left-top`, `left-bottom`, `right-top`, `right-bottom`, `bottom` 도킹 및 `toggleEdgeSlot`)
  5. `../../examples/scenarios/step5-tab-states-and-guards`: **Step 5. 탭 상태 제어 (`SPEC 02`)** (`dirty` `●` 점, `pinned` 4중 보호, `onBeforeCloseView` 닫기 취소 가드)
  6. `../../examples/scenarios/step6-dynamic-views-and-params`: **Step 6. 동적 탭 생성 & `params` 주입 (`SPEC 01`)** (`templateId` 기반 무제한 탭 인스턴스 생성 및 `updateView` 실시간 패치)
  7. `../../examples/scenarios/step7-header-and-context-menu`: **Step 7. 그룹 헤더 액션 & 우클릭 메뉴 확장 (`SPEC 02`)** (`renderGroupHeaderActions`, `getTabContextMenuItems`, `renderEmptyCenter`)
  8. `../../examples/scenarios/step8-shell-slots-and-themes`: **Step 8. TopBar / StatusBar 슬롯 & 커스텀 테마 (`SPEC 03`)** (`renderTopBarRight`, `renderStatusBarRight`, `RedDokiaTheme` 커스터마이징)
  9. `../../examples/scenarios/step9-resize-and-persistence`: **Step 9. 120fps 리사이즈 & 스토리지 버전/JSON (`SPEC 05`)** (`onViewResize` Zero-Allocation 이벤트, `storageVersion`, `reconcileRestoredTree`, JSON 직렬화)
- **선언형 스키마 기반 시나리오 구성 원칙 (Declarative Schema Architecture)**:
  - 모든 시나리오는 일관되게 `views.ts` (`RedDokiaViewSpec[]`), `layout.ts` (`RedDokiaLayoutSchema`), `index.tsx` (`<RedDokiaWorkbench />`) 3파일 구조를 유지하며, 가이드 뷰에서 `views.ts`와 `layout.ts` 코드를 함께 보여준다.

## 2. Documentation System (`../../docs` & `V0.0.1/`)
- **VitePress + TypeDoc 통합**:
  - `npm run build:docs` 실행 시 `typedoc`이 `../../src/index.ts`의 JSDoc/TypeDoc 주석을 추출하여 `docs/api/`(진입점: `docs/api/index.md`)를 생성하고, 이어서 `vitepress build docs`가 정적 문서 사이트 (`docs/.vitepress/dist`)를 빌드한다.
  - 개발 서버(`npm run dev`) 및 예제 화면 우측 상단 `Docs` 버튼은 `/docs/index.html`로 연결되어 빌드된 공식 문서를 즉시 서빙한다.
- **엔지니어링 명세 및 아키텍처 문서 관리 (`V0.0.1/`)**:
  - 코어 스펙 변경이나 로드맵 기능 구현 시 `V0.0.1/` 디렉토리의 마스터 플랜 및 상세 명세서들과 정합성을 유지한다:
    - `SPEC_00_MASTER_EXECUTION_PLAN.md` 및 `SPEC_01` ~ `SPEC_06` (동적 뷰, 탭 상태/가드, 모듈화, Root-Edge 분할, 스토리지 버전 관리, 9단계 마이크로 튜토리얼)
    - `REDDOKIA_POST_V001_COLD_AUDIT_AND_V002_ROADMAP.md` (경쟁 도킹 엔진 대비 냉정한 아키텍처 진단 및 10/10 로드맵)
    - `SPEC_07_TAB_BADGE_THEME_AND_OVERFLOW.md` ~ `SPEC_11_KEYBOARD_A11Y_AND_HOOK_MODULARIZATION.md` 및 `SPEC_07_TO_11_MASTER_VERIFICATION.md` (탭 배지/오버플로우, 그룹 드래그/스왑, 2D 교차 Sash, Zero-Unmount 플로팅 패널, 단축키/접근성 및 교차 검증 보고서)

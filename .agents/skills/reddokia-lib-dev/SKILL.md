---
name: reddokia-lib-dev
description: >-
  Workflow for developing, extending, building, and verifying the RedDokia (reddokia) library (src/), its Showcase + 9-Step progressive micro-tutorial example application (examples/scenarios/), and VitePress+TypeDoc documentation (docs/, V0.0.1/). Use when adding layout engine features, docking mechanics, tactile UX, themes, or workbench UI components.
---

# RedDokia (`reddokia`) Library Development Skill

`reddokia`은 현대적인 도킹 레이아웃 엔진들(Golden Layout, FlexLayout, Lumino, Dockview, Mosaic) 중 **성능(120fps Zero-Allocation), 개발자 경험(DX: 초간결 선언형 스키마), 촉각 UX(Zero-Unmount)** 모든 면에서 최고를 지향합니다. 코어 엔진, 모듈형 React 워크벤치 컴포넌트, Showcase + 9단계 마이크로 튜토리얼 예제, 공식 문서를 개발하고 검증할 때 다음 절차를 따릅니다.

## 1. 모듈별 책임 및 참조 문서
- `../../../src/types/index.ts`: 공개 타입, 선언형 레이아웃 스키마 (`RedDokiaLayoutSchema`, `RedDokiaSplitSchema`, `RedDokiaGroupSchema`), 런타임 노드 (`SplitNode`, `GroupNode`), 플로팅 그룹 (`RedDokiaFloatingGroup`), 2D Sash 교차점 (`SashIntersectionGeometry`), 동적 뷰 옵션 (`RedDokiaOpenViewOptions`, `RedDokiaViewMetadataPatch`), 컨텍스트 메뉴/헤더 슬롯 타입, 리사이즈 이벤트 (`RedDokiaResizeEvent`), 컨트롤러 인터페이스 (`RedDokiaController`), Props (`RedDokiaWorkbenchProps`) 정의
- `../../../src/core/geometrySolver.ts`: 가상 픽셀 기하학 솔버 (`solveLayoutGeometry`, 재귀 최소 크기/최대 크기 클램핑, `islandGap` 인셋 계산, 직교 Sash 2D 교차점 `intersections` 감지, 정적 `TypedArray` 스크래치 버퍼 및 In-Place 객체 재사용)
- `../../../src/core/sashResizeController.ts`: 1D Sash 및 2D Corner Sash 공용 Zero-Allocation Cascade Push 리사이즈 컨트롤러 (`prepareSashAxisSession`, `applySashAxisDelta`, 2축 독립 정적 `TypedArray` 슬롯 `axisSlot: 0 | 1`)
- `../../../src/core/treeOps.ts`: 레이아웃 스키마 컴파일러 (`compileLayoutSchema`), 불변/복제 기반 레이아웃 트리 변환 (`getEffectiveMinSize`, 분할, 그룹 도킹, 최외곽 루트 분할 `dockViewToRootEdgeInTree`, 그룹 단위 맞교환/이동 `swapGroupsInTree` / `dockGroupToTargetInTree` / `dockGroupToRootEdgeInTree`, 고정 탭 영역 클램핑 `reorderGroupViewInTree`, 다른 탭 모두 닫기 `closeOtherViewsInGroupInTree`, 동적 Edge 슬롯 생성 `dockViewToEdgeSlotInTree`, 고아 뷰 정화 `reconcileRestoredTree`)
- `../../../src/core/hitTester.ts`: 탭 및 그룹 드래그 앤 드롭 시 4단계 우선순위 (`edge-slot` → `root-zone` → `tab-bar` → `group-zone`) Zero-Allocation 히트 테스터
- `../../../src/components`:
  - `RedDokiaWorkbench.tsx`: 코어 도킹 오케스트레이터 (단일 스태킹 컨텍스트 기반 그리드 + 플로팅 100% Zero-Unmount 뷰 포털, 1D/2D 120fps Direct-DOM Sash 리사이저, 스마트 프리뷰 HUD, 탭 오버플로우 드롭다운, 키보드 단축키 및 WAI-ARIA 접근성)
  - `WorkbenchTopBar.tsx`, `WorkbenchEdgeBar.tsx`, `WorkbenchStatusBar.tsx`, `TabContextMenu.tsx`, `CommandPaletteModal.tsx`: 독립 추출된 5대 쉘 서브컴포넌트 (`../../../src/index.ts`에서 개별 export 지원)

상세 명세는 아래 레퍼런스 문서를 참고합니다:
- [API Reference](references/api-reference.md)
- [Layout Tree Schema & Invariants](references/layout-tree-schema.md)

## 2. 개발 및 빌드 검증 절차
1. `../../../src` 하위 모듈에 기능을 구현하고 TypeDoc 주석을 작성한 뒤 `src/index.ts`에서 공개 API로 export합니다.
2. 라이브러리 빌드를 실행하여 `dist/reddokia.js`, `dist/reddokia.umd.cjs`, `dist/style.css`, `dist/index.d.ts` 산출물을 갱신합니다:
   ```bash
   npm run build:lib
   ```
3. `../../../examples/scenarios` 하위의 `game-studio` 쇼케이스 및 `step1` ~ `step9` 마이크로 튜토리얼 시나리오에 데모 뷰 컴포넌트 (`views/*.tsx`), `views.ts`, `layout.ts` 설정을 연동합니다.
4. 공식 문서 (`../../../docs`)와 전체 빌드 및 타입 체크를 검증합니다:
   ```bash
   npm run build
   npx tsc --noEmit
   ```

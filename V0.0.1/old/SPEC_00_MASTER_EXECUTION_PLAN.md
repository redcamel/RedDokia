# SPEC 00: RedDokia (`reddokia`) 마스터 실행 계획서 (Master Execution Plan)

> **목적**: `V0.0.1/REDDOKIA_COMPETITIVE_EVALUATION_AND_NEXT_SPEC.md`에서 도출된 5대 필수 개선 과제를 **기존 코어 불변성(Zero-Allocation, Zero-Unmount, CenterStage 보호, 100% 하위 호환성)과 단 하나의 충돌도 없이 안전하게 구현하기 위한 마스터 엔지니어링 계획**을 정의한다.

---

## 1. 개별 상세 명세 문서 인덱스 (`V0.0.1/`)

각 항목은 독립적으로 검증 가능한 구체적 타입·알고리즘·엣지 케이스 방어 사양을 담은 개별 문서로 분리되어 있다:

1. **[`SPEC_01_DYNAMIC_VIEWS_AND_PARAMS.md`](SPEC_01_DYNAMIC_VIEWS_AND_PARAMS.md)** *(반드시 있어야 하는 핵심 기능 #1)*
   - **핵심**: 정적 싱글톤 `viewId` 한계 극복 — 런타임 동적 뷰 인스턴스 생성(`openView` 옵션 확장), 템플릿 컴포넌트 참조(`templateId`), 뷰별 `params` 주입, 런타임 메타데이터 패치(`updateView`), 그리고 동적 생성된 탭의 `localStorage` 직렬화/복원 정합성 보장.
2. **[`SPEC_02_TAB_STATES_AND_HEADER_SLOTS.md`](SPEC_02_TAB_STATES_AND_HEADER_SLOTS.md)** *(반드시 있어야 하는 핵심 기능 #2)*
   - **핵심**: 탭 마이크로 상태(`dirty` 미저장 도트 `●`, `pinned` 고정 탭), `onBeforeCloseView` 닫기 가드 훅, 그룹 헤더 우측 사용자 정의 액션 슬롯(`renderGroupHeaderActions`).
3. **[`SPEC_03_WORKBENCH_MODULARIZATION.md`](SPEC_03_WORKBENCH_MODULARIZATION.md)** *(반드시 수정해야 하는 구조 문제 #1)*
   - **핵심**: 1,875줄 단일 파일 `../../src/components/RedDokiaWorkbench.tsx`를 6개 단일 책임 서브 컴포넌트 (`WorkbenchTopBar`, `WorkbenchEdgeBar`, `WorkbenchStatusBar`, `CommandPaletteModal`, `TabContextMenu`, `RedDokiaWorkbench`)로 분리 및 `renderTopBarRight`, `renderStatusBarRight` 확장 슬롯 제공.
4. **[`SPEC_04_ROOT_EDGE_DROP_ZONES.md`](SPEC_04_ROOT_EDGE_DROP_ZONES.md)** *(반드시 있어야 하는 핵심 기능 #3)*
   - **핵심**: 워크벤치 최외곽 4면(`root-zone`: `top`, `bottom`, `left`, `right`) 전체 분할 드롭존 히트 테스트 및 트리 변환(`dockViewToRootEdgeInTree`).
5. **[`SPEC_05_STORAGE_VERSIONING_AND_RECONCILIATION.md`](SPEC_05_STORAGE_VERSIONING_AND_RECONCILIATION.md)** *(반드시 수정해야 하는 안정성 문제 #2)*
   - **핵심**: `storageVersion` 기반 스키마 버전 검증 및 저장된 트리와 최신 `views` 레지스트리 간의 자동 정합성 보정(`reconcileRestoredTree`: 삭제된 고아 뷰(Orphan View) 자동 제거 및 동적 뷰 복원).

---

## 2. 왜 이 실행 순서여야 하는가? (의존성 및 무결성 분석)

```mermaid
flowchart LR
  S05["1순위: SPEC_05\nStorage Versioning &\nTree Reconciliation"] --> S01["2순위: SPEC_01\nDynamic Views, Params &\nupdateView API"]
  S01 --> S02["3순위: SPEC_02\nTab States (dirty/pinned) &\nGroup Header Slots"]
  S02 --> S04["4순위: SPEC_04\nRoot-Edge Drop Zones\n(hitTester + treeOps)"]
  S04 --> S03["5순위: SPEC_03\nWorkbench Component\nModularization"]
```

1. **1단계 (`SPEC_05` → `SPEC_01`)**:
   - 동적 뷰(`SPEC_01`)를 먼저 만들고 스토리지 정합성(`SPEC_05`)을 나중에 만들면, 런타임에 동적으로 추가한 탭이 `localStorage`에 저장된 뒤 새로고침했을 때 `views` prop에 해당 `viewId`가 없어 빈 탭(유령 탭)이 렌더링되는 치명적 버그가 발생한다.
   - 따라서 **`SPEC_05`의 트리 정합성 보정기(`reconcileRestoredTree`)와 동적 뷰 메타데이터 직렬화 포맷을 `SPEC_01`과 함께 설계**해야 완벽하게 맞물린다.
2. **2단계 (`SPEC_02`)**:
   - `SPEC_01`에서 `controller.updateView(viewId, patch)`가 준비되면, `SPEC_02`의 `dirty: boolean`이나 `pinned: boolean` 상태 변경도 동일한 상태 파이프라인을 통해 깔끔하게 처리된다.
3. **3단계 (`SPEC_04`)**:
   - 순수 코어 함수 영역 (`../../src/core/hitTester.ts`, `src/core/treeOps.ts`)에서 `root-zone` 히트 테스트와 루트 분할 트리를 완성한다.
4. **4단계 (`SPEC_03`)**:
   - `SPEC_01`~`SPEC_04`의 Props와 컨트롤러 인터페이스가 확정된 상태에서 `../../src/components/RedDokiaWorkbench.tsx`를 서브 컴포넌트로 분할하면, 파일 분리 후 인터페이스를 다시 뜯어고치는 이중 작업을 100% 방지할 수 있다.

---

## 3. 아키텍처 불변성 충돌 방지 검증 매트릭스 (Zero-Regression Checklist)

| 검증 항목 | 잠재적 위험 요인 | 각 SPEC에 반영된 방어 설계 |
| :--- | :--- | :--- |
| **1. Zero-Unmount 보존** | 동적 뷰 추가/삭제 시 `viewIds` 배열 순서가 바뀌어 기존 뷰가 리마운트될 위험 | 평탄화 오버레이 레이어에서 `key={viewId}`를 고유 문자열로 유지하고, 닫힌 동적 뷰만 레지스트리에서 정리(`keepAlive` 옵션 지원). |
| **2. Zero-Allocation 성능** | `hitTester.ts`에 `root-zone` 추가 시 객체 할당 발생 위험 | 기존 `DockHitTarget` 정적 재사용 버퍼(`_defaultHitBuffer`)의 `kind` 유니온에 `'root-zone'`만 추가하고 `previewRect`를 In-Place 갱신하여 할당 0바이트 유지. |
| **3. Direct-DOM Sash & Drag Ref** | `RedDokiaWorkbench.tsx` 모듈 분리 시 `edgeBucketDomRefs`나 `tabListDomRefs`가 끊길 위험 | 서브 컴포넌트(`WorkbenchEdgeBar`)에 `edgeBucketDomRefs: React.MutableRefObject<Record<EdgeSlot, HTMLElement \| null>>`를 직접 전달하여 DOM 측정 경로 100% 보존. |
| **4. Pinned 탭과 트리 정규화** | `closeViewByIdInTree` 또는 `closeOtherViewsInGroupInTree`가 `pinned` 탭까지 닫아버릴 위험 | `treeOps.ts`의 닫기 함수에 `unclosableViewIds?: ReadonlySet<string>`을 전달하여 `closable === false` 또는 `pinned === true`인 뷰는 트리 수준에서 원천 보호. |
| **5. 100% 하위 호환성** | 기존 4개 시나리오(`game-studio`, `step1`~`step3`) 코드가 깨질 위험 | 모든 신규 필드(`params`, `dirty`, `pinned`, `storageVersion`, `renderGroupHeaderActions`)는 Optional(`?`)로 설계하여 기존 코드 수정 0줄로 동작 보장. |

---

## 4. 완료 판정 기준 (Definition of Done)
1. `npm run build:lib` (ESM + UMD + `.d.ts` 타입 선언 생성) 에러 0건.
2. `npm run build:docs` (TypeDoc API 추출 + VitePress 정적 문서 빌드) 에러 0건.
3. `npm run build` 및 `npx tsc --noEmit` 통과.
4. `../../examples/scenarios`의 `Step 3` 및 `Showcase (game-studio)`에서 동적 탭 생성 (`params`), `dirty`/`pinned` 토글, Root-Edge 드롭존이 정상 작동함을 검증.

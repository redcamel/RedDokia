# SPEC 03: `RedDokiaWorkbench` 컴포넌트 모듈 분리 및 셸 슬롯 확장 명세

> **분류**: 반드시 수정해야 하는 구조 문제 #1 (Architecture & Maintainability)
> **대상 파일**: `../../src/components/RedDokiaWorkbench.tsx` 및 신규 `src/components/workbench/*.tsx`

---

## 1. 문제 정의 (Problem Statement)

현재 `../../src/components/RedDokiaWorkbench.tsx`는 **1,875줄**에 달하는 거대한 단일 파일로, 다음 역할들이 한 컴포넌트 함수 내부에 모두 뒤섞여 있다:
1. 기하학 솔버(`solveLayoutGeometry`) 실행 및 120fps Direct-DOM Sash 리사이저
2. Direct-DOM 탭 드래그 앤 드롭(`hitTestDockTarget`) 및 탭 삽입 스냅 측정기
3. 상단 워크벤치 헤더 (`View`/`Layout` 드롭다운 메뉴, 검색 버튼, 테마 스위처, 리셋 버튼)
4. 좌/우 4-Corner EdgeBar 스트라이프 레일 (`L-TOP`, `L-BTM`, `R-TOP`, `R-BTM`)
5. 하단 상태바 (`Bottom` 토글 버튼, 활성 그룹/뷰 경로, 그룹 카운터, 해상도 표시)
6. 탭 우클릭 컨텍스트 메뉴 (`tabContextMenu`)
7. `Ctrl+K` 커맨드 팔레트 모달 (`commandPaletteOpen`)

이 구조는 가독성과 유지보수성을 떨어뜨릴 뿐 아니라, 호스트 앱이 상단바나 상태바에 자체 UI를 끼워 넣기 어렵게 만든다.

---

## 2. 모듈 분리 아키텍처 (`../../src/components`)

`../../src/components/RedDokiaWorkbench.tsx`를 **코어 오케스트레이터(약 750줄 이하)**로 슬림화하고, UI 셸 서브 컴포넌트들을 `src/components/` 하위로 명확히 분리한다:

```text
src/components/
├── RedDokiaWorkbench.tsx       # 코어 상태, Direct-DOM Sash/Drag 엔진, 그룹/뷰 오버레이 렌더링
├── ViewIcon.tsx               # 아이콘 매퍼 (기존 유지)
├── WorkbenchTopBar.tsx        # 상단 헤더 바 (메뉴, 커맨드 팔레트 트리거, 테마 스위처, 커스텀 슬롯)
├── WorkbenchEdgeBar.tsx       # 좌/우 4-Corner Edge 스트라이프 바
├── WorkbenchStatusBar.tsx     # 하단 상태바 (Bottom 슬롯 트리거, 텔레메트리, 커스텀 슬롯)
├── TabContextMenu.tsx         # 탭 우클릭 컨텍스트 메뉴 팝오버
└── CommandPaletteModal.tsx    # Ctrl+K 커맨드 팔레트 모달
```

---

## 3. 분리 시 절대 깨지면 안 되는 Ref & 성능 계약 (Critical Invariants)

서브 컴포넌트로 분리할 때 가장 주의해야 할 부분은 **Direct-DOM 드래그 히트 테스트가 참조하는 DOM 엘리먼트 Ref들**이다.

### 3.1 `edgeBucketDomRefs` 전달 규격
- `RedDokiaWorkbench.tsx`의 `detectEdgeSlotAtPoint(clientX, clientY)` 함수는 탭 드래그 중(`pointermove`) `edgeBucketDomRefs.current[slot]`의 `getBoundingClientRect()`를 읽어 마우스가 어느 Edge 슬롯 위에 있는지 감지한다.
- 따라서 분리되는:
  - `WorkbenchEdgeBar.tsx`에는 `edgeBucketDomRefs`를 전달하여 `left-top`, `left-bottom`, `right-top`, `right-bottom` 컨테이너 `div`의 `ref`가 기존과 100% 동일하게 등록되도록 보장한다.
  - `WorkbenchStatusBar.tsx`에도 `edgeBucketDomRefs`를 전달하여 `bottom` 버튼의 `ref`가 정확히 등록되도록 보장한다.

### 3.2 불필요한 리렌더링 차단
- Sash 드래그(`handleSashPointerDown`) 및 탭 드래그 이동(`onPointerMove`) 중에는 React `setState`가 호출되지 않고 Direct-DOM 스타일만 조작되므로, 분리된 서브 컴포넌트들도 드래그 도중 리렌더링이 0회로 유지된다.

---

## 4. 셸 커스터마이징 슬롯 추가 (`../../src/types/index.ts`)

호스트 애플리케이션이 상단바와 하단 상태바에 자체 컨트롤(예: 빌드 실행 버튼, FPS 미터, 사용자 프로필 등)을 주입할 수 있도록 `RedDokiaWorkbenchProps`에 슬롯을 추가한다:

```ts
export interface RedDokiaWorkbenchProps {
  // ... 기존 Props
  /** 상단 헤더 바 우측 영역에 추가로 렌더링할 커스텀 UI 슬롯 */
  renderTopBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
  /** 하단 상태바 우측 영역에 추가로 렌더링할 커스텀 UI 슬롯 */
  renderStatusBarRight?: (props: { controller: RedDokiaController }) => React.ReactNode;
}
```

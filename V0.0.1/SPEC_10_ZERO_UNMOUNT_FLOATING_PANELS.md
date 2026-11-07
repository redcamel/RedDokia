# SPEC 10: 단일 뷰 포털 투영 기반 100% Zero-Unmount 플로팅(Floating) 패널 명세

> **목표 점수**: 플로팅 (Floating) / Detach 패널 **5.0 → 10.0 / 10**
> **대상 파일**: `../src/types/index.ts`, `src/core/geometrySolver.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 해결해야 할 핵심 문제 (Problem Statement)

- Dockview와 FlexLayout은 탭을 그리드 밖으로 분리하여 화면 위에 띄워 놓을 수 있는 **플로팅 그룹(Floating Panel)**을 지원하지만, 현재 RedDokia은 그리드 내부 분할만 지원한다.
- 특히 일반적인 도킹 라이브러리들은 탭을 플로팅 창으로 떼어낼 때 DOM 계층을 이동시켜 **React 컴포넌트 언마운트(Unmount) 및 WebGPU/WebGL Context Lost를 유발하는 치명적 한계**가 있다.
- RedDokia은 **"그리드 ↔ 플로팅 창 전환 시에도 단 1번의 언마운트도 발생하지 않는(Zero-Unmount) 플로팅 레이어"**를 구현하여 경쟁 엔진들을 압도해야 한다.

---

## 2. 왜 RedDokia의 플로팅 아키텍처는 100% Zero-Unmount인가?

```mermaid
flowchart LR
  subgraph Grid["1. 그리드 그룹 & 플로팅 프레임 레이어"]
    G["Grid Group Shells (z-0)"]
    F["Floating Window Chrome (z-30)\n(탭 헤더 + 테두리 + 리사이즈 핸들만 렌더링)"]
  end
  subgraph Portal["2. 단일 평면 뷰 포털 레이어 (절대 이동 안 함)"]
    V1["View A DOM (z-10, Grid 좌표)"]
    V2["View B DOM (z-35, Floating 좌표로 투영!)"]
  end
  F -. "top, left, width, height, zIndex 동기화" .-> V2
```

1. **뷰 컴포넌트(`viewDomRefs[viewId]`)는 평탄화 뷰 포털 레이어에서 절대 떠나지 않는다!**
2. 탭이 플로팅 창(`FloatingGroupState`)으로 분리(Detach)되면:
   - 플로팅 창의 **크롬(탭바 + 외곽 프레임 + 우측 하단 리사이즈 그립)**만 `z-30`에 렌더링된다.
   - 플로팅 창의 활성 뷰(`activeViewId`)는 기존 뷰 포털 레이어에 그대로 머물면서, `solveLayoutGeometry`가 해당 뷰의 `viewRects[activeViewId]`를 플로팅 프레임의 바디 영역 좌표(`top: f.top + TAB_HEADER_HEIGHT`, `left: f.left + 1`, `width: f.width - 2`, `height: f.height - TAB_HEADER_HEIGHT - 1`, `zIndex: 35`)로 계산해 준다!
3. 따라서 **그리드 → 플로팅 분리(Detach)**, **플로팅 창 드래그 이동/리사이즈**, **플로팅 → 그리드 재도킹(Re-dock)** 전 과정에서 **React 컴포넌트 언마운트는 0회**이며, 120fps Direct-DOM 이동/리사이즈가 그대로 작동한다.

---

## 3. 상세 데이터 모델 및 API 명세

### 3.1 `RedDokiaFloatingGroup` 타입 (`../src/types/index.ts`)
```ts
export interface RedDokiaFloatingGroup {
  /** 플로팅 그룹 고유 ID (`float-...`) */
  id: string;
  /** 플로팅 창 상단 좌표 (워크벤치 컨테이너 상대 px) */
  top: number;
  /** 플로팅 창 좌측 좌표 (px) */
  left: number;
  /** 플로팅 창 너비 (px, 최소 240) */
  width: number;
  /** 플로팅 창 높이 (px, 최소 160) */
  height: number;
  /** 플로팅 창에 포함된 뷰 ID 목록 */
  views: string[];
  /** 현재 활성 탭 뷰 ID */
  activeViewId: string | null;
  /** 포커스 순서 (클릭 시 최상단으로 올리기 위한 z-order 가중치) */
  zOrder: number;
}
```
- `RedDokiaLayoutState`에 `floatingGroups?: RedDokiaFloatingGroup[]` 필드를 추가하여 `localStorage`에도 플로팅 창 위치와 크기가 그대로 저장·복원되게 한다.
- `ViewGeometry`에 `floating?: boolean` 및 `zOrder?: number`를 추가하여 플로팅 뷰는 그리드 뷰(`z-10`) 및 플로팅 프레임(`z-30`)보다 높은 `z-35` 레벨에서 렌더링되도록 보장한다.

### 3.2 컨트롤러 API 및 사용자 조작 경로
1. **`controller.floatView(viewId, rect?)`**:
   - 지정한 `viewId`를 현재 그리드(또는 다른 플로팅 그룹)에서 제거하고 새로운 플로팅 창으로 띄운다.
2. **UI 트리거**:
   - 탭 우클릭 컨텍스트 메뉴(`TabContextMenu.tsx`)에 **"플로팅 창으로 분리 (Float Panel)"** 항목 추가.
   - 플로팅 창 우측 상단에 **"그리드로 다시 도킹 (Dock Back to Center)"** 버튼 및 닫기(`X`) 버튼 제공.
3. **플로팅 창에서 탭을 드래그하여 그리드로 재도킹 (Seamless Re-dock)**:
   - 플로팅 창의 탭을 잡고 그리드 영역(5-Zone, Tab-Bar, Root-Edge, Edge-Slot)으로 드래그 앤 드롭하면 기존 그리드 탭과 100% 동일하게 도킹되며, 마지막 탭이 빠져나간 빈 플로팅 창은 자동으로 닫힌다.

---

## 4. 안전성 및 Z-Index 레이어링 검증 (Verification Checklist)
- [x] **Z-Index 충돌 완전 해결**:
  - `z-0`: 그리드 그룹 쉘 (`ws-themed-group`)
  - `z-10`: 그리드 내부 활성 뷰 (`viewRect.floating !== true`)
  - `z-20`: 1D Sash 리사이즈 핸들
  - `z-25`: 2D Corner Sash 교차점 핸들
  - `z-30 + zOrder * 2`: 플로팅 창 프레임 쉘 (`RedDokiaFloatingGroup`)
  - `z-31 + zOrder * 2`: 플로팅 창 내부 활성 뷰 (`viewRect.floating === true`) — **자신이 속한 플로팅 프레임 바로 위에 위치하며, 다른 상위 플로팅 창이 덮으면 그 아래로 자연스럽게 가려지도록 `30 + zOrder * 2` 쌍(Pair)으로 zIndex를 부여!**
  - `z-40`: 드래그 도킹 프리뷰 (`dropPreviewDomRef`)
  - `z-50`: 드래그 고스트 칩, 컨텍스트 메뉴, 커맨드 팔레트
- [x] **위 `30 + zOrder * 2` (프레임) / `31 + zOrder * 2` (뷰 컨텐츠) 쌍 설계의 완벽성**:
  - 플로팅 창 A(`zOrder: 1` → 프레임 `32`, 뷰 `33`) 위에 플로팅 창 B(`zOrder: 2` → 프레임 `34`, 뷰 `35`)가 겹쳐 있을 때, B의 프레임(`34`)과 B의 뷰(`35`)가 A의 뷰(`33`)를 완벽하게 덮는다! 단일 뷰 포털을 쓰면서도 다중 플로팅 창의 겹침 순서(Stacking Context)가 100% 정확하게 작동한다.
- [x] **동적 뷰(`SPEC 01`) 및 스토리지 정합성(`SPEC 05`) 연동**:
  - `pruneClosedDynamicViews`는 `rootGrid`뿐만 아니라 `floatingGroups` 내부에 존재하는 `viewId`도 살아 있는 마운트 뷰로 합산하여, 동적 생성된 탭을 플로팅 창으로 떼어내도 `runtimeViews` 메타데이터가 절대 삭제되지 않도록 보장한다.
  - `closeViewById` 및 `reconcileRestoredTree` 복원 시에도 `floatingGroups`에서 닫히거나 유효하지 않은 뷰를 제거하고, `views.length === 0`이 된 빈 플로팅 창은 자동으로 정리(Prune)한다.

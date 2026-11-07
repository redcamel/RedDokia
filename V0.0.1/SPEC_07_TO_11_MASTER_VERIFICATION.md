# SPEC 07 ~ SPEC 11 마스터 교차 검증 및 전 항목 10/10 달성 실행 계획서

> **목적**: `SPEC 07` ~ `SPEC 11`의 개별 계획들이 서로 결합되었을 때 기하학 솔버, 정적 메모리 버퍼, Z-Index 스태킹 컨텍스트, Zero-Unmount 불변성에서 단 하나의 충돌도 없는지 최종 검증한다.

---

## 1. 5대 핵심 스펙 요약 및 달성 점수 목표

| 스펙 문서 | 해결하는 약점 | 핵심 아키텍처 해법 | 완료 후 점수 |
| :--- | :--- | :--- | :---: |
| **[`SPEC_07`](SPEC_07_TAB_BADGE_THEME_AND_OVERFLOW.md)** | 메인 탭 `badge` 누락, 테마 색상 하드코딩, 다중 탭 오버플로우 | 탭 `badge` 렌더링 + 테마 토큰(`tabActiveBg` 등) 바인딩 + 우측 `▾` 탭 목록 드롭다운 & `scrollIntoView` | **10 / 10** |
| **[`SPEC_08`](SPEC_08_GROUP_DRAG_SWAP_AND_DOCK_HUD.md)** | 그룹 통째 이동 불가, 도킹 프리뷰 의미 모호 | 그룹 드래그 핸들(`GripVertical`) + `swapGroupsInTree` / `dockGroupToTargetInTree` + Direct-DOM 프리뷰 HUD 배지 | **10 / 10** |
| **[`SPEC_09`](SPEC_09_2D_CORNER_SASH_INTERSECTION.md)** | 4분할 뷰포트 중심점 2D 대각선 리사이즈 미지원 | `SashIntersectionGeometry` 자동 감지 + X/Y 듀얼 정적 `TypedArray` 버퍼 기반 120fps 동시 리사이즈 | **10 / 10** |
| **[`SPEC_10`](SPEC_10_ZERO_UNMOUNT_FLOATING_PANELS.md)** | 플로팅(Detach) 창 부재 및 타 엔진의 플로팅 시 언마운트 문제 | 단일 뷰 포털 좌표 투영(`30 + zOrder*2` / `31 + zOrder*2` 쌍)으로 **100% Zero-Unmount 플로팅 패널** 구현 | **10 / 10** |
| **[`SPEC_11`](SPEC_11_KEYBOARD_A11Y_AND_HOOK_MODULARIZATION.md)** | 키보드 탭 전환/A11y 부족 및 포인터 핸들러 비대화 | `Alt+[/]`, `Alt+W`, `Alt+F` 단축키(입력창 가드 포함) + WAI-ARIA + `sashResizeController.ts` 분리 | **10 / 10** |

---

## 2. 스펙 간 교차 안전성 정밀 검증 (Cross-Spec Safety Audit)

### 검증 1: `SPEC 09` (2D Corner Sash)와 정적 `TypedArray` 버퍼 충돌 여부
- **질문**: 2D 코너를 드래그할 때 가로 분할(`horizSash`)과 세로 분할(`vertSash`)을 한 프레임에 동시에 계산하면 기존 1차원 `_sashActiveMask`, `_sashInitialPx` 버퍼가 덮어써지지 않는가?
- **해결 확인**: `SPEC 09`와 `SPEC 11`의 `sashResizeController.ts`에서 **축별 독립 정적 슬롯(`AxisSlot 0 = X축`, `AxisSlot 1 = Y축`, 크기 `2 * MAX_CASCADE_CHILDREN`)**을 사용하도록 설계하여, 두 축을 동시에 계산해도 메모리 덮어쓰기가 **0%**임을 검증 완료.

### 검증 2: `SPEC 10` (플로팅 패널)과 Zero-Unmount 뷰 포털의 Z-Index 정합성
- **질문**: 모든 뷰가 단일 뷰 포털 컨테이너 안에 있으면, 플로팅 창 A 위에 플로팅 창 B가 겹칠 때 A의 뷰 컨텐츠가 B의 프레임을 뚫고 올라오지 않는가?
- **해결 확인**: 뷰 포털 래퍼(`pointer-events-none absolute inset-0`) 자체에는 `z-index`를 주지 않고(새 Stacking Context를 만들지 않음!), 개별 그리드 뷰에는 `zIndex: 10`, 플로팅 창 `k`(`zOrder: k`)의 프레임에는 `zIndex: 30 + k * 2`, 해당 플로팅 창의 활성 뷰에는 `zIndex: 31 + k * 2`를 부여한다.
  - 이 설계를 통해 부모 `<main>` 컨테이너라는 **단일 Stacking Context** 안에서 `[그리드 프레임(0) < 그리드 뷰(10) < 1D Sash(20) < 2D Corner(25) < 플로팅1 프레임(32) < 플로팅1 뷰(33) < 플로팅2 프레임(34) < 플로팅2 뷰(35) < 드롭 프리뷰(40)]` 순서가 수학적으로 완벽하게 보장된다!

### 검증 3: 마지막 남은 중앙 탭을 플로팅(`SPEC 10`)으로 떼어낼 때 `CenterStage` 보호
- **질문**: 중앙 그룹에 탭이 1개 남았을 때 이를 플로팅 창으로 분리하면 중앙 그룹이 사라지지 않는가?
- **해결 확인**: `normalizeTree`의 `isCenterRootGroup: true` 불변성 덕분에 마지막 탭이 플로팅으로 빠져나가도 중앙 그룹은 사라지지 않고 `renderEmptyCenter` 빈 화면을 안전하게 유지한다.

### 검증 4: `SPEC 08` (그룹 통째 Swap & 이동) 시 `edgeSlot` 오염 및 자기 분할 방지
- **질문**: 좌측 사이드바 그룹(`edgeSlot: 'left-top'`)과 중앙 에디터 그룹(`isCenterRootGroup: true`)을 그룹 드래그로 맞바꾸면(`Swap`), 사이드바 슬롯 속성이 중앙으로 옮겨가지 않는가? 또한 그룹을 자기 자신 위로 드롭하면 어떻게 되는가?
- **해결 확인**:
  1. `swapGroupsInTree`는 두 `GroupNode`의 구조적 정체성(`id`, `edgeSlot`, `isCenterRootGroup`, `size`, `constraints`)은 원래 자리에 그대로 두고 **오직 두 그룹이 보유한 탭 목록(`views`)과 `activeViewId`만 맞바꾸도록 설계**하여 슬롯 오염을 원천 차단했다.
  2. `sourceGroupId === targetGroupId`인 자기 자신 드롭은 즉시 No-op으로 무시한다.

### 검증 5: `SPEC 10` (플로팅 패널)과 `SPEC 01` (동적 뷰) / `SPEC 05` (스토리지 복원) 교차 안전성
- **질문**: 런타임에 동적 생성한 뷰(`templateId`)를 플로팅 창으로 분리했을 때, `rootGrid`에서 빠져나갔다고 해서 `pruneClosedDynamicViews`가 동적 뷰 패치를 지워버리지 않는가?
- **해결 확인**: `pruneClosedDynamicViews(nextRoot, nextFloatingGroups, currentRuntimeViews)`가 `nextRoot`와 `nextFloatingGroups` 양쪽 모두에서 마운트된 뷰 ID를 수집하도록 설계하여 플로팅 상태의 동적 뷰도 100% 안전하게 보존된다.

---

## 3. 권장 실행 순서 (Execution Sequence)

1. **`SPEC 07` 실행**: 탭 `badge` 렌더링, 테마 토큰 동기화, 탭 오버플로우 드롭다운(`▾`) 및 활성 탭 자동 스크롤 구현
2. **`SPEC 08` 실행**: Direct-DOM 도킹 프리뷰 스마트 HUD 배지 및 그룹 통째 드래그/Swap(`swapGroupsInTree`, `dockGroupToTargetInTree`) 구현
3. **`SPEC 09` & `SPEC 11` 통합 실행**: `../src/core/sashResizeController.ts` 분리 + 2D Corner Sash 교차점 동시 리사이즈 + 키보드 단축키/ARIA 적용
4. **`SPEC 10` 실행**: `floatingGroups` 기반 Zero-Unmount 플로팅 패널 레이어 및 컨트롤러/컨텍스트 메뉴 연동
5. **예제 및 문서 최종 빌드 검증**: `npm run build` & `npx tsc --noEmit`

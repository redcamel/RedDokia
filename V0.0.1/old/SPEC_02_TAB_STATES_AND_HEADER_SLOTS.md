# SPEC 02: 탭 마이크로 상태 (`dirty`, `pinned`), 닫기 가드 및 그룹 헤더 슬롯 명세

> **분류**: 반드시 있어야 하는 핵심 기능 #2 (Tactile UX & Customization)
> **대상 파일**: `../../src/types/index.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 문제 정의 (Problem Statement)

현대 IDE(VS Code, WebStorm) 및 3D 제작 툴(Blender, Unreal) 도킹 탭바에는 다음 3가지 필수 UX가 존재하지만 현재 RedDokia에는 누락되어 있다:
1. **미저장 상태 표시 (`dirty: boolean`)**: 에디터/씬이 수정되었을 때 탭 우측에 원형 도트(`●`)를 표시하여 사용자에게 저장되지 않았음을 직관적으로 알리는 기능.
2. **탭 고정 (`pinned: boolean`)**: 자주 보는 핵심 탭을 실수로 닫지 못하도록 고정(Pin)하고, `다른 탭 모두 닫기`에서도 보호하며, 그룹 내 탭 목록 좌측에 우선 배치하는 기능.
3. **그룹 헤더 우측 액션 슬롯 (`renderGroupHeaderActions`)**: 각 패널 그룹의 탭바 우측(최소화 버튼 옆)에 뷰별 도구 아이콘(예: 새 탭 추가 `+`, 콘솔 비우기, 3D 카메라 리셋 등)을 호스트 앱이 자유롭게 주입할 수 있는 확장 슬롯.

---

## 2. 상세 설계 및 엣지 케이스 방어 (Detailed Design & Edge Cases)

### 2.1 `dirty` 탭 렌더링 및 인터랙션 규격
- `viewSpec.dirty === true`일 때:
  - 탭에 마우스를 올리지 않은 평상시에는 닫기(`X`) 아이콘 대신 테마 강조색(`#00CDD7` 또는 `activeTheme.accentTeal`) 원형 도트(`w-2 h-2 rounded-full`)를 렌더링한다.
  - 마우스를 탭 또는 버튼 위에 호버(`group-hover/tab`)하면 원형 도트가 닫기(`X`) 아이콘으로 자연스럽게 전환되어 클릭 시 닫을 수 있다 (단, `pinned: true`이거나 `closable: false`이면 호버 시에도 닫기 아이콘으로 바뀌지 않음).

### 2.2 `pinned` 탭 보호 및 정렬 불변성 (4대 방어선)
`pinned: true`인 탭은 단순한 아이콘 표시가 아니라 **엔진의 모든 닫기/정렬 경로에서 일관되게 보호**되어야 한다:
1. **탭 헤더 UI**:
   - 탭 제목 우측에 닫기(`X`) 버튼 대신 고정 핀(`Pin` 아이콘, `w-3 h-3 text-[#00CDD7]`)을 표시한다. 핀 아이콘 클릭 시 고정 해제(`pinned: false`)로 토글된다.
2. **마우스 휠 클릭(중간 버튼 클릭) 방어**:
   - `handleTabPointerDown`에서 `e.button === 1` (휠 클릭) 발생 시, `views[viewId]?.closable !== false && !views[viewId]?.pinned`일 때만 `closeViewById(viewId)`를 실행한다.
3. **`closeOtherViewsInGroupInTree` (다른 탭 모두 닫기) 방어**:
   - `../../src/core/treeOps.ts`의 `closeOtherViewsInGroupInTree(root, groupId, keepViewId, fallbackFactory, protectedViewIds?)`에서 `keepViewId`뿐만 아니라 `protectedViewIds` (`pinned === true || closable === false`인 뷰 ID 집합)에 포함된 모든 탭을 닫지 않고 보존한다!
4. **탭 고정 시 그룹 내 좌측 정렬 및 드래그 경계 클램핑 (Pin Zone Invariant)**:
   - `controller.togglePinView(viewId)`로 탭을 고정(`pinned: true`)하면, 소속 그룹의 `views` 배열에서 기존의 고정된 탭들 바로 뒤(일반 탭들 앞, 인덱스 `pinnedCount`)로 자동 이동시켜 항상 고정 탭들이 좌측에 모이도록 정렬한다.
   - 반대로 고정 해제(`pinned: false`) 시에는 해당 그룹의 마지막 고정 탭 바로 뒤 인덱스로 이동시킨다.
   - 또한 탭 드래그 앤 드롭(`reorderGroupViewInTree`) 시, 해당 그룹의 고정 탭 개수(`pinnedCount`)를 계산하여:
     - 드래그 중인 탭이 `pinned === true`이면 삽입 인덱스를 `[0, pinnedCount]` 범위로 클램핑하고,
     - 드래그 중인 탭이 일반 탭(`!pinned`)이면 삽입 인덱스를 `[pinnedCount, views.length]` 범위로 클램핑하여 **일반 탭이 고정 탭 왼쪽으로 침범하지 못하도록 보장**한다.

### 2.3 닫기 전 가드 훅 (`onBeforeCloseView`)
- 호스트 애플리케이션이 `dirty: true`인 문서를 닫기 전에 저장 확인을 하거나 닫기를 취소할 수 있도록 `RedDokiaWorkbenchProps`에 선택적 가드 콜백을 추가한다:
  ```ts
  /**
   * 사용자가 탭 닫기(X 버튼, 휠 클릭, 컨텍스트 메뉴, controller.closeView)를 시도할 때 호출됩니다.
   * `false`를 반환하면 탭 닫기가 취소됩니다.
   */
  onBeforeCloseView?: (viewId: string, viewSpec?: RedDokiaViewSpec) => boolean | void;
  ```

### 2.4 그룹 헤더 우측 커스텀 액션 슬롯 (`renderGroupHeaderActions`)
- **타입 정의 (`../../src/types/index.ts`)**:
  ```ts
  export interface RedDokiaGroupHeaderRenderProps {
    /** 대상 그룹 노드 */
    group: GroupNode;
    /** 현재 그룹에서 활성화된 뷰 ID */
    activeViewId: string | null;
    /** 현재 활성 뷰의 명세 */
    activeViewSpec?: RedDokiaViewSpec;
    /** 명령형 컨트롤러 */
    controller: RedDokiaController;
  }
  ```
  `RedDokiaWorkbenchProps`에 추가:
  ```ts
  /** 각 탭 그룹 헤더의 우측 액션 영역(최소화 버튼 좌측)에 렌더링할 커스텀 UI 슬롯 */
  renderGroupHeaderActions?: (props: RedDokiaGroupHeaderRenderProps) => React.ReactNode;
  ```
- **이벤트 버블링 방어**:
  - 그룹 탭바에는 `onDoubleClick={() => toggleMaximizeGroup(group.id)}`가 걸려 있다.
  - 사용자가 `renderGroupHeaderActions` 내부의 버튼을 빠르게 두 번 클릭했을 때 의도치 않게 그룹이 최대화(Zen Mode)되는 버그를 막기 위해, 우측 액션 컨테이너 `div`에 `onDoubleClick={e => e.stopPropagation()}`을 반드시 적용한다.

---

## 3. 컨트롤러 및 컨텍스트 메뉴 확장

1. **`RedDokiaController` 추가 메서드**:
   - `togglePinView: (viewId: string) => void`: 특정 탭의 고정(`pinned`) 상태를 토글하고 그룹 내 탭 위치를 고정 영역으로 정렬.
   - `setViewDirty: (viewId: string, dirty: boolean) => void`: 특정 탭의 미저장(`dirty`) 도트 상태를 설정 (`updateView(viewId, { dirty })`의 직관적 헬퍼).
2. **탭 우클릭 컨텍스트 메뉴 (`TabContextMenu`) 항목 추가**:
   - `탭 고정 (Pin Tab)` / `탭 고정 해제 (Unpin Tab)` 항목 추가.
   - `pinned: true`인 탭을 우클릭했을 때는 `탭 닫기 (Close)` 버튼을 비활성화하거나 숨김 처리.

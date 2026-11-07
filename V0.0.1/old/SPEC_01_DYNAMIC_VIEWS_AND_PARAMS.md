# SPEC 01: 동적 뷰 인스턴스 생성, `params` 주입 및 런타임 메타데이터 업데이트 명세

> **분류**: 반드시 있어야 하는 핵심 기능 #1 (Critical Feature)
> **대상 파일**: `../../src/types/index.ts`, `src/components/RedDokiaWorkbench.tsx`, `src/core/treeOps.ts`

---

## 1. 문제 정의 (Problem Statement)

현재 `RedDokia`은 `<RedDokiaWorkbench views={VIEWS} />`로 전달된 정적 뷰 배열의 `id`와 탭이 1:1로 고정된 **싱글톤 뷰 구조**다.
이로 인해 실제 프로덕션 환경에서 다음 시나리오를 구현할 수 없다:
1. **다중 파일 에디터**: 하나의 `ShaderEditorView` 컴포넌트를 재사용하여 `PBRSurface.wgsl`, `PostProcess.wgsl`, `Lighting.wgsl` 등 서로 다른 파일 경로(`params: { filePath }`)를 가진 탭을 런타임에 동적으로 추가하는 기능.
2. **뷰포트 복제**: 하나의 `Viewport3DView` 컴포넌트를 복제하여 `Perspective`, `Top`, `Front` 카메라(`params: { cameraMode }`) 탭을 여러 개 띄우는 기능.
3. **런타임 탭 상태 변경**: 파일 이름이 변경되거나 저장 여부가 바뀔 때 특정 탭의 `title`, `badge`, `dirty`, `params`를 코드로 즉시 업데이트하는 기능.

---

## 2. 해결 아키텍처 설계 (Solution Architecture)

기존의 단순 정적 `views: RedDokiaViewSpec[]` 선언 방식은 **100% 그대로 유지**하면서, **런타임 동적 뷰 오버레이 맵(`dynamicViews: Record<string, RedDokiaDynamicViewPatch>`)**을 결합하는 **하이브리드 레지스트리 아키텍처**를 도입한다.

### 2.1 왜 `dynamicViews` 분리 레이어인가? (설계 검증)
- React 컴포넌트 함수(`component`)는 JSON 직렬화(`localStorage`)가 불가능하다.
- 따라서 동적으로 생성되는 탭이 기존 뷰의 컴포넌트를 재사용할 수 있도록 **`templateId?: string`** (원본 `RedDokiaViewSpec.id` 참조) 개념을 도입한다.
- 이렇게 하면:
  1. 런타임에는 `component`를 직접 넘기거나 `templateId`로 원본 뷰의 `component`를 상속받아 렌더링할 수 있다.
  2. `localStorage`에 저장할 때는 직렬화 가능한 메타데이터(`id`, `templateId`, `title`, `icon`, `badge`, `params`, `dirty`, `pinned`, `closable`)만 저장하고, 새로고침 복원 시 `templateId`를 통해 원본 `views`의 `component`와 다시 안전하게 결합된다!

---

## 3. 상세 타입 명세 (`../../src/types/index.ts`)

### 3.1 `RedDokiaViewSpec` 확장
```ts
export interface RedDokiaViewSpec<TParams = Record<string, any>> {
  /** 뷰 고유 식별자 */
  id: string;
  /**
   * 동적 인스턴스 뷰일 경우, 컴포넌트(`component`/`render`)를 상속받을 원본 뷰 ID.
   * 지정 시 `localStorage` 새로고침 복원 후에도 원본 컴포넌트로 완벽하게 복원됩니다.
   */
  templateId?: string;
  /** 탭 및 메뉴에 표시될 제목 */
  title: string;
  /** 내장 아이콘 이름 문자열 또는 커스텀 React 아이콘 노드 */
  icon?: string | React.ReactNode;
  /** 뷰의 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  defaultRole?: GroupRole;
  /** 메뉴 및 탭 보조 배지 텍스트 */
  badge?: string;
  /** 탭 닫기(`X`) 버튼 허용 여부 (기본값: `true`) */
  closable?: boolean;
  /** 미저장 변경사항(`●` 도트) 표시 여부 (기본값: `false`) */
  dirty?: boolean;
  /** 탭 고정 여부 (`true`일 경우 닫기 버튼이 숨겨지고 우클릭 일괄 닫기에서 보호됨) */
  pinned?: boolean;
  /** 뷰 컴포넌트에 전달할 커스텀 파라미터 객체 (파일 경로, 엔티티 ID, 카메라 설정 등) */
  params?: TParams;
  /** 이 뷰를 렌더링할 React 컴포넌트 */
  component?: React.ComponentType<RedDokiaViewRenderProps<TParams>>;
  /** 이 뷰를 렌더링할 인라인 렌더 함수 (`component` 대안) */
  render?: (props: RedDokiaViewRenderProps<TParams>) => React.ReactNode;
}
```

### 3.2 `RedDokiaOpenViewOptions` 및 `RedDokiaController` 확장
```ts
/**
 * `controller.openView(viewId, options)` 호출 시 전달할 수 있는 옵션.
 * 문자열(`targetGroupId`)을 직접 전달하는 기존 시그니처와도 100% 하위 호환됩니다.
 */
export interface RedDokiaOpenViewOptions<TParams = Record<string, any>> {
  /** 탭을 열 대상 그룹 ID (생략 시 현재 활성 문서 그룹 또는 CenterStage 그룹) */
  targetGroupId?: string;
  /** 동적 뷰 생성 시 컴포넌트 템플릿으로 삼을 기존 뷰 ID */
  templateId?: string;
  /** 동적 뷰의 탭 제목 (생략 시 기존 뷰 제목 또는 `viewId`) */
  title?: string;
  /** 아이콘 이름 문자열 또는 커스텀 노드 */
  icon?: string | React.ReactNode;
  /** 보조 배지 텍스트 */
  badge?: string;
  /** 기본 역할 (`'document'` | `'tool'` | `'any'`) */
  defaultRole?: GroupRole;
  /** 닫기 허용 여부 */
  closable?: boolean;
  /** 미저장 상태 표시 여부 */
  dirty?: boolean;
  /** 탭 고정 여부 */
  pinned?: boolean;
  /** 뷰 컴포넌트에 주입할 파라미터 */
  params?: TParams;
  /** 동적 뷰 전용 컴포넌트 (직접 전달 시 사용, 직렬화 복원을 위해서는 `templateId` 권장) */
  component?: React.ComponentType<RedDokiaViewRenderProps<TParams>>;
}

export type RedDokiaViewMetadataPatch<TParams = Record<string, any>> = Partial<
  Pick<
    RedDokiaViewSpec<TParams>,
    'title' | 'icon' | 'badge' | 'closable' | 'dirty' | 'pinned' | 'params'
  >
>;
```

`RedDokiaController` 인터페이스 변경:
```ts
export interface RedDokiaController {
  /**
   * 특정 뷰를 문서 그룹(또는 지정한 그룹)에 열고 활성화합니다.
   * 등록되지 않은 새로운 `viewId`와 `RedDokiaOpenViewOptions`(`templateId`, `params`, `title` 등)를 전달하면
   * 런타임에 새로운 동적 탭 인스턴스를 즉시 생성하여 마운트합니다.
   */
  openView: (
    viewId: string,
    targetGroupOrOptions?: string | RedDokiaOpenViewOptions
  ) => void;
  /**
   * 특정 뷰의 메타데이터(`title`, `dirty`, `pinned`, `badge`, `params` 등)를 런타임에 즉시 갱신합니다.
   */
  updateView: (viewId: string, patch: RedDokiaViewMetadataPatch) => void;
  // ... 기존 메서드 동일
}
```

### 3.3 `RedDokiaViewRenderProps` 확장
```ts
export interface RedDokiaViewRenderProps<TParams = Record<string, any>> {
  viewId: string;
  viewSpec?: RedDokiaViewSpec<TParams>;
  /** `viewSpec?.params`에 대한 단축 접근자 (항상 안전하게 참조 가능) */
  params?: TParams;
  groupId: string | null;
  isActive: boolean;
  width: number;
  height: number;
  layoutState: RedDokiaLayoutState;
  geometry: SolvedGeometry;
  controller: RedDokiaController;
}
```

---

## 4. 상태 병합 및 생명주기 상세 계획 (`RedDokiaWorkbench.tsx`)

1. **`RedDokiaLayoutState.runtimeViews` 단일 상태 통합 (원자적 업데이트 보장)**:
   - `runtimeViews?: Record<string, RedDokiaSerializedViewPatch>`를 별도 `useState`로 두지 않고 **`RedDokiaLayoutState` 내부 필드로 직접 통합**한다.
   - 이렇게 해야 `controller.openView(newViewId, options)` 또는 `closeView(viewId)` 호출 시 **트리(`rootGrid`) 변경과 동적 뷰 메타데이터(`runtimeViews`) 변경이 단 1회의 `setLayoutState` 원자적 트랜잭션**으로 처리되며, `localStorage` 초기화/저장 및 `resetLayout()` 시에도 불일치가 절대 발생하지 않는다.
2. **기본 레지스트리(`baseViews`)와 `layoutState.runtimeViews` 결합**:
   - `baseViews`: `props.views`로부터 생성된 정적 맵.
   - 최종 `views` (`useMemo`):
     - `baseViews`의 각 항목에 `layoutState.runtimeViews?.[id]`가 있으면 병합.
     - `runtimeViews`에만 존재하는 동적 `viewId`의 경우, `patch.templateId`가 가리키는 `baseViews[patch.templateId]`로부터 `component`, `render`, `icon`, `defaultRole`을 상속받아 완전한 `RedDokiaViewSpec`을 구성.
3. **동적 뷰 닫기 및 리셋 시 메모리/Ref 정리 규칙**:
   - 정적 `baseViews`에 속한 뷰는 탭을 닫아도 다시 메뉴에서 열 수 있도록 `views` 맵에 유지한다.
   - 반면 런타임에 동적으로 생성된 뷰(`!baseViews[viewId]`)는 탭이 닫힐 때(`closeViewById`) 또는 `resetLayout()` 실행 시 `runtimeViews`에서 제거하고, 동시에 `delete viewDomRefs.current[viewId]` 및 `delete prevViewDimsRef.current[viewId]`를 수행하여 **메모리 누수(DOM 오버레이 및 Ref 누적)를 원천 차단**한다.
4. **Zero-Unmount 보장**:
   - 열린 상태의 동적 탭이 다른 그룹으로 분할·도킹 이동하는 동안에는 `viewId`가 그대로 유지되므로 평탄화 오버레이 레이어에서 `key={viewId}`가 유지되어 언마운트가 절대 발생하지 않는다.

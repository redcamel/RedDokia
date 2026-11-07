# SPEC 05: 스토리지 버전 관리 (`storageVersion`) 및 트리 정합성 자동 보정 명세

> **분류**: 반드시 수정해야 하는 안정성 문제 #2 (Persistence & Schema Evolution)
> **대상 파일**: `../../src/types/index.ts`, `src/core/treeOps.ts`, `src/components/RedDokiaWorkbench.tsx`

---

## 1. 문제 정의 (Problem Statement)

현재 `RedDokiaWorkbench`는 `storageKey`가 주어지면 `localStorage`에 `{ wsTheme, edgeBars, statusBarVisible, activeGroupId, rootGrid }`를 저장하고, 앱 재실행 시 이를 그대로 복원한다.
여기에는 실무 배포 시 발생하는 **3가지 심각한 정합성 문제**가 잠재되어 있다:

1. **스키마 변경 시 구버전 캐시 충돌**:
   - 개발자가 앱을 업데이트하여 초기 레이아웃(`defaultLayout`) 구조를 바꾸거나 새로운 필수 뷰를 추가했음에도, 사용자의 브라우저 `localStorage`에 과거 버전의 `rootGrid`가 남아 있어 새 레이아웃이 반영되지 않는다.
2. **삭제된 뷰(Orphan View) 잔류 문제**:
   - 코드에서 특정 뷰(`id: 'old-panel'`)를 삭제했는데, `localStorage`에서 복원된 `GroupNode.views` 배열에는 여전히 `'old-panel'`이 들어 있어 클릭해도 아무 내용도 나오지 않는 빈 유령 탭이 남는다.
3. **동적 생성 뷰(`SPEC_01`) 복원 유실 문제**:
   - 사용자가 런타임에 `controller.openView('shader-2', { templateId: 'shader-wgsl', title: 'Lighting.wgsl', params: { ... } })`로 만든 탭은 `rootGrid`에는 `'shader-2'`가 저장되지만, 동적 뷰 메타데이터(`runtimeViewPatches`)가 함께 저장되지 않으면 새로고침 후 제목과 `params`, `component`를 잃어버린다.

---

## 2. 해결 아키텍처 설계 (Solution Architecture)

### 2.1 `storageVersion` 도입 (`../../src/types/index.ts`)
`RedDokiaWorkbenchProps`에 버전 식별자를 추가한다:
```ts
export interface RedDokiaWorkbenchProps {
  // ... 기존 Props
  /** 지정 시 해당 키로 `localStorage`에 레이아웃 상태를 자동 저장 및 복원 */
  storageKey?: string;
  /**
   * 스토리지 스키마 버전 (기본값: `'1'`).
   * 레이아웃 구조를 변경했을 때 이 값을 올리면 기존 사용자의 구버전 캐시를 안전하게 폐기하고 최신 `defaultLayout`으로 초기화합니다.
   */
  storageVersion?: string | number;
}
```

### 2.2 직렬화 페이로드 구조 확장
`localStorage`에 저장되는 JSON 페이로드를 다음과 같이 표준화한다:
```ts
interface StoredWorkbenchPayload {
  /** 스토리지 포맷 및 사용자 정의 스키마 버전 */
  version: string;
  wsTheme: string;
  edgeBars: { left: boolean; right: boolean; bottom: boolean };
  statusBarVisible: boolean;
  activeGroupId: string;
  rootGrid: SplitNode;
  /** 런타임에 동적 생성되었거나 수정된 뷰 메타데이터 패치 맵 (SPEC_01 연동) */
  runtimeViews?: Record<string, RedDokiaSerializedViewPatch>;
}
```
- 복원 시 `String(parsed.version ?? '1') !== String(storageVersion)`이면 즉시 구버전 데이터를 무시하고 최신 `compileLayoutSchema(defaultLayout)`으로 초기화한다.

### 2.3 트리 정합성 보정기 (`reconcileRestoredTree` in `../../src/core/treeOps.ts`)
버전이 일치하여 `rootGrid`를 복원할 때도, 현재 유효한 뷰 ID 집합(`validViewIds: ReadonlySet<string>`, 즉 `baseViews` + 복원된 `runtimeViews` 중 유효한 항목)과 대조하는 **`reconcileRestoredTree(root, validViewIds, fallbackFactory)`**를 반드시 거친다:

```ts
/**
 * 복원된 레이아웃 트리에서 현재 레지스트리에 더 이상 존재하지 않는 고아 뷰(Orphan View) ID를 제거하고,
 * 활성 탭(`activeViewId`)과 빈 그룹을 안전하게 재정규화합니다.
 */
export function reconcileRestoredTree(
  root: SplitNode,
  validViewIds: ReadonlySet<string>,
  fallbackFactory?: () => SplitNode
): SplitNode
```

#### 동작 단계:
1. 트리의 모든 `GroupNode`를 순회하며 `node.views` 배열에서 `!validViewIds.has(vId)`인 유령 뷰 ID를 제거한다.
2. 만약 `node.activeViewId`가 제거된 뷰였다면 `node.views[0] ?? null`로 자동 재지정한다.
3. 모든 문서 탭이 고아 뷰여서 제거된 일반 그룹(`emptyBehavior === 'prune'`)은 `normalizeTree(clone, true, fallbackFactory)`가 자동으로 트리에서 깔끔하게 정리(Prune)한다.
4. 만약 모든 뷰가 사라져 중앙 그룹마저 비게 되더라도 `CenterStage` 보호 불변성에 의해 빈 중앙 스테이지가 안전하게 유지된다.

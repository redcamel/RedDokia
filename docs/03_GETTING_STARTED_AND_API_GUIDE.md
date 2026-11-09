# 3. 시작하기 및 API 가이드 (Getting Started & API Guide)

## 3.1 선언형 4-File 역할 분리 표준 (`SPEC 70`)

`RedDokia`는 레이아웃 구조와 뷰 메타데이터, 그리고 실제 UI 컴포넌트 구현이 뒤섞이지 않도록 **4-File 선언형 아키텍처 표준**을 권장합니다:

1. **`layoutSchema.ts`**: 순수 `RedDokiaLayoutSchema` 트리 구조 정의 전용 (`0 JSX`)
2. **`viewsSchema.ts`**: 순수 `RedDokiaViewSchema[]` 메타데이터 레지스트리 및 `component` 참조 매핑 전용 (`.ts` 확장자로 인라인 JSX 작성 원천 금지)
3. **`panels.tsx`**: 실제 개별 패널 UI(`React.FC<RedDokiaViewRenderProps>`) 구현 전용
4. **`index.tsx`**: `<RedDokiaWorkbench />` 또는 `<RedDokiaGrid />` 조립 엔트리 전용

```ts
// 1. layoutSchema.ts — 순수 레이아웃 스키마 정의
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 240, views: ['scene-tree'] },
    {
      type: 'col',
      size: 1000,
      children: [
        {
          type: 'row',
          centerStage: true,
          size: 740,
          children: [
            { views: ['viewport-3d'], size: 620 },
            { views: ['shader-wgsl'], size: 380 }
          ]
        },
        { edgeSlot: 'bottom', size: 260, views: ['asset-drawer'] }
      ]
    }
  ]
};
```

```ts
// 2. viewsSchema.ts — 순수 뷰 메타데이터 스키마 레지스트리 (.ts 확장자)
import type { RedDokiaViewSchema } from 'reddokia';
import {
  SceneTreePanel,
  Viewport3DPanel,
  ShaderWgslPanel,
  AssetDrawerPanel
} from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'scene-tree', title: '씬 계층구조', icon: 'ListTree', component: SceneTreePanel },
  { id: 'viewport-3d', title: '3D Viewport', icon: 'Frame', component: Viewport3DPanel },
  { id: 'shader-wgsl', title: 'PBRSurface.wgsl', icon: 'Code2', component: ShaderWgslPanel },
  { id: 'asset-drawer', title: '에셋 브라우저', icon: 'Terminal', component: AssetDrawerPanel }
];
```

```tsx
// 3. index.tsx — 워크벤치 조립 엔트리
import React, { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';
import 'reddokia/style.css';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={controllerRef}
      title="RedDokia Studio"
      logoText="RD"
      storageKey="my-studio-layout-v1"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}
```

---

## 3.2 명령형 컨트롤러 API (`RedDokiaController`)

`ref` 또는 각 뷰 컴포넌트의 `controller` prop을 통해 코드로 레이아웃을 제어할 수 있습니다.

| 메서드 | 설명 |
| :--- | :--- |
| `openView(viewId, targetGroupOrOptions?)` | 지정한 뷰를 문서 그룹에 열거나 동적/프리뷰 탭 옵션(`RedDokiaOpenViewOptions`)으로 활성화합니다. |
| `updateView(viewId, patch)` | 런타임에 특정 뷰의 `title`, `dirty`, `badge`, `pinned`, `preview`, `closable` 메타데이터를 즉시 갱신합니다 (`SPEC 02, 33`). |
| `setGroupOptions(groupId, options)` | 런타임에 특정 그룹의 탭 헤더 표시(`showHeader: boolean`) 및 외부 드롭 잠금(`locked: boolean`)을 전환합니다 (`SPEC 61, 63`). |
| `closeView(viewId)` | 특정 뷰 탭을 닫고 MRU(Most Recently Used) 포커스 히스토리 스택에 따라 직전 활성 탭으로 복귀합니다 (`SPEC 41`). |
| `closeOtherViews(groupId, keepViewId)` | 그룹 내에서 지정한 탭과 보호된(`pinned`/`closable: false`) 탭을 제외한 나머지 탭을 일괄 닫습니다 (`SPEC 41`). |
| `closeViewsToRight(groupId, pivotViewId)` | 그룹 내에서 기준 탭 우측에 위치한 탭들을 일괄 닫습니다 (`SPEC 41`). |
| `closeSavedViews(groupId)` | 그룹 내에서 미저장(`dirty: true`) 탭을 제외한 저장된 탭들을 일괄 닫습니다 (`SPEC 41`). |
| `closeAllViews(groupId)` | 그룹 내에서 보호된 탭을 제외한 모든 탭을 일괄 닫습니다 (`SPEC 41`). |
| `splitGroup(groupId, direction)` | 그룹을 `'horizontal'`(우측) 또는 `'vertical'`(하단)로 분할합니다. |
| `dockViewToGroup(viewId, groupId, zone)` | 뷰를 대상 그룹의 `'center' \| 'left' \| 'right' \| 'top' \| 'bottom'` 존으로 도킹합니다. |
| `dockViewToEdge(viewId, slot)` | 뷰를 `'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom'`에 도킹합니다. |
| `toggleEdgeSlotDrawer(slot)` | 특정 Edge 슬롯을 그리드 고정 도킹 ↔ Slide-Over 오버레이 드로어 모드로 전환합니다 (`SPEC 34`). |
| `floatView(viewId, rect?)` / `floatGroup(groupId, rect?)` | 단일 뷰 또는 그룹 전체를 Zero-Unmount 플로팅 윈도우로 분리합니다 (`SPEC 10, 36, 46`). |
| `redockFloatingGroup(floatingId, targetGroupId?)` | 플로팅 창의 모든 탭을 그리드로 일괄 재도킹합니다 (`SPEC 52`). |
| `popoutView(viewId, rect?)` / `popoutGroup(groupId, rect?)` | 단일 뷰 또는 그룹 전체를 별도 OS 브라우저 팝아웃 창(`window.open` Portal)으로 분리합니다 (`SPEC 20, 58, 63`). |
| `dockBackPopoutView(viewId, targetGroupId?, singleTabOnly?)` | 팝아웃 창 전체 또는 개별 탭을 메인 윈도우로 즉시 복귀시킵니다 (`SPEC 58, 63`). |
| `toggleMaximizeGroup(groupId?)` | 활성 그룹의 전체 화면 최대화(Zen Mode)를 토글합니다. (`Shift+Esc`) |
| `equalizeSplit(splitId)` | 분할 컨테이너의 자식 크기를 균등하게 맞춥니다. (Sash 더블클릭과 동일) |
| `undoLayout()` / `redoLayout()` | 최대 30단계 레이아웃 구조 변경을 실행 취소 / 다시 실행합니다 (`SPEC 29`). |
| `setTheme(themeId)` / `setLocale(locale)` | 런타임에 내장 테마(`'dark'` \| `'light'`) 및 UI 언어(`'ko' \| 'en'`)를 전환합니다 (`SPEC 18, 44`). |
| `exportLayoutJson()` / `importLayoutJson(json)` | 현재 레이아웃 스냅샷(그리드, 플로팅, 팝아웃, 런타임 동적 뷰 포함)을 JSON으로 직렬화하거나 복원합니다 (`SPEC 15, 63`). |

---

## 3.3 내장 키보드 단축키 및 드래그 제스처

- **`Ctrl + K` (macOS: `Cmd + K`)**: 내장 커맨드 팔레트 열기 (모든 뷰 열기, 분할, 테마 변경, 프리셋 전환 검색, 시맨틱 아이콘 `<ViewIcon />` 표시, 검색어 즉시 지우기 `X` 버튼, 하단 단축키 가이드 푸터 및 화살표 키 탐색 시 자동 스크롤 추적 `SPEC 72, 75, 76`)
- **`Ctrl + B` (macOS: `Cmd + B`)**: 좌측 상단 사이드바(`left-top`) 토글
- **`Ctrl + J` (macOS: `Cmd + J`)**: 하단 패널(`bottom`) 토글
- **`Alt + ← / → / ↑ / ↓`**: 2D 기하학 기반 인접 그룹으로 포커스 점프 (`focusAdjacentGroup`, `SPEC 48`)
- **`Alt + Z` / `Alt + Shift + Z`**: 레이아웃 구조 변경 실행 취소(Undo) / 다시 실행(Redo) (`SPEC 29`)
- **`Shift + Escape` (또는 탭 헤더 더블클릭 / 헤더 최대화 버튼)**: 현재 활성 그룹 전체 화면 최대화(Zen Mode) 토글
- **`F2` (또는 탭 더블클릭)**: 탭 제목 인라인 이름 변경 (`SPEC 33`)
- **`Delete` (탭 포커스 시)**: 활성 탭 닫기 (잠금 그룹에서는 보호되며, 다중 탭 팝아웃 창에서는 해당 탭을 메인 창으로 즉시 복귀 `SPEC 75, 76`)
- **`← / → / Home / End` (탭바 포커스 시)**: 그리드, 플로팅, 다중 탭 팝아웃 창 내부 탭 간 키보드 포커스 및 활성 탭 전환 (`SPEC 75`)
- **`↑ / ↓ / Home / End / Escape` (메뉴 및 팝오버 오픈 시)**: 상단 `View`/`Layout` 드롭다운, 탭 오버플로우(`+N`) 팝오버, 탭 우클릭 컨텍스트 메뉴(`Lock/Unlock Group` 포함) 내 키보드 항목 탐색 및 `:focus-visible` 하이라이트 (`SPEC 74, 75, 76`)
- **탭 드래그 중 `Alt` 홀드 (또는 스테이지 외부로 드롭)**: 스냅을 우회하고 마우스 위치에 즉시 플로팅 창으로 분리 (`SPEC 36, 46`)
- **탭/그룹 드래그 중 `Escape` 키**: 진행 중인 드래그 세션을 즉시 취소하고 원상 복구 (`SPEC 43`)
- **Sash 구분선 또는 2D 코너 교차점 더블클릭 / 포커스 후 `Enter`**: 인접 분할 영역(또는 2D 코너 십자 분할 영역) 균등 크기 복원 (`SPEC 09, 21, 76`)

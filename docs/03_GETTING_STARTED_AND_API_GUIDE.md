# 3. 시작하기 및 API 가이드 (Getting Started & API Guide)

## 3.1 기본 사용법 (`<RedDokiaWorkbench />`)

현대적인 도킹 레이아웃 엔진 표준에 따라 **뷰 컴포넌트 레지스트리(`RedDokiaViewSpec[]`)**와 **선언형 재귀 박스/스플릿 레이아웃 스키마(`RedDokiaLayoutSchema`)**를 정의하여 `<RedDokiaWorkbench />`에 주입합니다.

```tsx
import React, { useRef } from 'react';
import {
  RedDokiaWorkbench,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaViewSpec
} from 'reddokia';
import 'reddokia/style.css';

// 1. 뷰 레지스트리 정의 (어디에 배치될지와 무관한 순수 뷰 명세)
const VIEWS: RedDokiaViewSpec[] = [
  { id: 'scene-tree', title: '씬 계층구조', icon: 'ListTree', component: SceneTreeView },
  { id: 'viewport-3d', title: '3D Viewport', icon: 'Frame', component: Viewport3DView },
  { id: 'shader-wgsl', title: 'PBRSurface.wgsl', icon: 'Code2', component: ShaderWgslView },
  { id: 'asset-drawer', title: '에셋 브라우저', icon: 'Terminal', component: AssetDrawerView }
];

// 2. 선언형 재귀 박스/스플릿 레이아웃 스키마 (row / col / views)
const INITIAL_LAYOUT: RedDokiaLayoutSchema = {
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

export function App() {
  const controllerRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={controllerRef}
      title="RedDokia Studio"
      logoText="RD"
      storageKey="my-studio-layout-v1"
      views={VIEWS}
      defaultLayout={INITIAL_LAYOUT}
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
| `closeView(viewId)` | 특정 뷰 탭을 닫고 MRU(Most Recently Used) 포커스 히스토리 스택에 따라 직전 활성 탭으로 복귀합니다 (`SPEC 41`). |
| `closeOtherViews(groupId, keepViewId)` | 그룹 내에서 지정한 탭과 보호된(`pinned`/`closable: false`) 탭을 제외한 나머지 탭을 일괄 닫습니다 (`SPEC 41`). |
| `closeViewsToRight(groupId, pivotViewId)` | 그룹 내에서 기준 탭 우측에 위치한 탭들을 일괄 닫습니다 (`SPEC 41`). |
| `closeSavedViews(groupId)` | 그룹 내에서 미저장(`dirty: true`) 탭을 제외한 저장된 탭들을 일괄 닫습니다 (`SPEC 41`). |
| `closeAllViews(groupId)` | 그룹 내에서 보호된 탭을 제외한 모든 탭을 일괄 닫습니다 (`SPEC 41`). |
| `splitGroup(groupId, direction)` | 그룹을 `'horizontal'`(우측) 또는 `'vertical'`(하단)로 분할합니다. |
| `dockViewToGroup(viewId, groupId, zone)` | 뷰를 대상 그룹의 `'center' \| 'left' \| 'right' \| 'top' \| 'bottom'` 존으로 도킹합니다. |
| `dockViewToEdge(viewId, slot)` | 뷰를 `'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom'`에 도킹합니다. |
| `toggleEdgeSlotDrawer(slot)` | 특정 Edge 슬롯을 그리드 고정 도킹 ↔ Slide-Over 오버레이 드로어 모드로 전환합니다 (`SPEC 34`). |
| `floatView(viewId, rect?)` | 뷰를 Zero-Unmount 플로팅 윈도우로 분리합니다 (`SPEC 10, 36`). |
| `popoutView(viewId, rect?)` | 뷰를 별도 OS 브라우저 팝아웃 창(`window.open` Portal)으로 분리합니다 (`SPEC 20`). |
| `toggleMaximizeGroup(groupId?)` | 활성 그룹의 전체 화면 최대화(Zen Mode)를 토글합니다. (`Shift+Esc`) |
| `equalizeSplit(splitId)` | 분할 컨테이너의 자식 크기를 균등하게 맞춥니다. (Sash 더블클릭과 동일) |
| `undoLayout()` / `redoLayout()` | 최대 30단계 레이아웃 구조 변경을 실행 취소 / 다시 실행합니다 (`SPEC 29`). |
| `setLocale(locale)` / `getLocale()` | 내장 UI 언어(`'ko' \| 'en'`)를 런타임에 전환하거나 조회합니다 (`SPEC 44`). |
| `exportLayoutJson()` | 현재 레이아웃 스냅샷을 JSON 문자열로 직렬화하여 반환합니다. |
| `importLayoutJson(json)` | 직렬화된 JSON 스냅샷을 검증·정규화하여 레이아웃을 복원합니다. |

---

## 3.3 내장 키보드 단축키 및 드래그 제스처

- **`Ctrl + K` (macOS: `Cmd + K`)**: 내장 커맨드 팔레트 열기 (모든 뷰 열기, 분할, 테마 변경, 프리셋 전환 검색)
- **`Ctrl + B` (macOS: `Cmd + B`)**: 좌측 상단 사이드바(`left-top`) 토글
- **`Ctrl + J` (macOS: `Cmd + J`)**: 하단 패널(`bottom`) 토글
- **`Alt + Z` / `Alt + Shift + Z`**: 레이아웃 구조 변경 실행 취소(Undo) / 다시 실행(Redo) (`SPEC 29`)
- **`Shift + Escape` (또는 탭 헤더 더블클릭 / 헤더 최대화 버튼)**: 현재 활성 그룹 전체 화면 최대화(Zen Mode) 토글
- **`F2` (또는 탭 더블클릭)**: 탭 제목 인라인 이름 변경 (`SPEC 33`)
- **탭 드래그 중 `Alt` 홀드 (또는 스테이지 외부로 드롭)**: 스냅을 우회하고 마우스 위치에 즉시 플로팅 창으로 분리 (`SPEC 36`)
- **탭/그룹 드래그 중 `Escape` 키**: 진행 중인 드래그 세션을 즉시 취소하고 원상 복구 (`SPEC 43`)
- **Sash 구분선 더블클릭**: 인접 분할 영역 균등 크기 복원

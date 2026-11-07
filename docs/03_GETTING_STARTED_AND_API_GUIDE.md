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
| `openView(viewId, targetGroupId?)` | 지정한 뷰를 문서 그룹에 열거나 이미 열려 있으면 해당 탭을 활성화합니다. |
| `closeView(viewId)` | 특정 뷰 탭을 닫고 트리를 정규화합니다. |
| `splitGroup(groupId, direction)` | 그룹을 `'horizontal'`(우측) 또는 `'vertical'`(하단)로 분할합니다. |
| `dockViewToGroup(viewId, groupId, zone)` | 뷰를 대상 그룹의 `'center' \| 'left' \| 'right' \| 'top' \| 'bottom'` 존으로 도킹합니다. |
| `dockViewToEdge(viewId, slot)` | 뷰를 `'left-top' \| 'left-bottom' \| 'right-top' \| 'right-bottom' \| 'bottom'`에 도킹합니다. |
| `toggleMaximizeGroup(groupId?)` | 활성 그룹의 전체 화면 최대화(Zen Mode)를 토글합니다. (`Shift+Esc`) |
| `equalizeSplit(splitId)` | 분할 컨테이너의 자식 크기를 균등하게 맞춥니다. (Sash 더블클릭과 동일) |
| `exportLayoutJson()` | 현재 레이아웃 트리를 JSON 문자열로 직렬화하여 반환합니다. |
| `importLayoutJson(json)` | 직렬화된 JSON 문자열을 검증·정규화하여 레이아웃을 복원합니다. |

---

## 3.3 내장 키보드 단축키

- **`Ctrl + K` (macOS: `Cmd + K`)**: 내장 커맨드 팔레트 열기 (모든 뷰 열기, 분할, 테마 변경, 프리셋 전환 검색)
- **`Ctrl + B` (macOS: `Cmd + B`)**: 좌측 상단 사이드바(`left-top`) 토글
- **`Ctrl + J` (macOS: `Cmd + J`)**: 하단 패널(`bottom`) 토글
- **`Shift + Escape` (또는 탭 헤더 더블클릭)**: 현재 활성 그룹 전체 화면 최대화(Zen Mode) 토글
- **Sash 구분선 더블클릭**: 인접 분할 영역 균등 크기 복원

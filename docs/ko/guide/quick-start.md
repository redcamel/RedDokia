# 설치 및 빠른 시작

`RedDokia`를 설치하고 기본 2-패널 레이아웃부터 실전 프로젝트용 4-파일 구조까지 단계별로 구성하는 방법을 안내합니다.

---

## 요구 사항 및 설치

`RedDokia`는 외부 런타임 의존성이 전혀 없는 **Zero-Dependency Vanilla DOM 엔진(`reddokia`)**을 본체로 제공하며, **React(`reddokia/react`)**, **Vue 3(`reddokia/vue`)**, **Svelte(`reddokia/svelte`)** 공식 어댑터와 TypeScript 타입 정의를 기본 포함합니다.

- **`reddokia`**: 프레임워크 무관 순수 TypeScript/DOM 엔진(`createRedDokia`, `createRedDokiaGrid`) 및 모든 공통 스키마·컨트롤러 타입(`RedDokiaLayoutSchema`, `RedDokiaViewSchema`, `RedDokiaViewRenderProps`)
- **`reddokia/react`**: React 18+ / 19+ 컴포넌트(`<RedDokia />`, `<RedDokiaGrid />`, `<ViewIcon />`)
- **`reddokia/vue`**: Vue 3 컴포넌트(`<RedDokia />`, `<RedDokiaGrid />`, `createRedDokiaVue`)
- **`reddokia/svelte`**: Svelte 4 / 5 컴포넌트 및 액션(`<RedDokia />`, `<RedDokiaGrid />`, `use:redDokia`)

```bash
npm install reddokia
```

::: info 별도의 CSS 파일을 import할 필요가 없습니다
`reddokia`에서 컴포넌트를 불러오면 격리된 코어 스타일시트가 `document.head`에 한 번 자동 등록됩니다. 별도의 `import 'reddokia/style.css'` 구문 없이 바로 사용할 수 있습니다.
:::

---

## 최소 구성으로 실행하기

가장 먼저 확인할 점은 **상위 컨테이너의 크기**입니다. `<RedDokia />`와 `<RedDokiaGrid />`는 부모 요소의 `width: 100%`, `height: 100%`를 채우므로 감싸는 컨테이너에 명시적인 높이가 지정되어 있어야 합니다.

::: warning 상위 컨테이너 높이 지정 필수
부모 요소의 높이가 `0px`이면 레이아웃이 화면에 보이지 않습니다. 전체 화면 앱이라면 `height: '100vh'`, Flex 레이아웃 내부라면 `flex: 1`과 `minHeight: 0`을 함께 지정하세요.
:::

```tsx
import { RedDokia } from 'reddokia/react';
import type {
  RedDokiaLayoutSchema,
  RedDokiaViewSchema
} from 'reddokia';

const views: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: '탐색기',
    icon: 'FolderTree',
    render: () => <div style={{ padding: 16 }}>파일 트리 영역</div>
  },
  {
    id: 'editor',
    title: 'main.ts',
    icon: 'FileCode',
    render: ({ width, height }) => (
      <div style={{ padding: 16 }}>
        에디터 영역 ({Math.round(width)} × {Math.round(height)} px)
      </div>
    )
  }
];

const defaultLayout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 240, views: ['explorer'] },
    { centerStage: true, size: 760, views: ['editor'] }
  ]
};

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia
        title="My Workspace"
        views={views}
        defaultLayout={defaultLayout}
      />
    </div>
  );
}
```

---

## 권장 구조: 4-파일 역할 분리 패턴

패널 수가 늘어나는 실제 애플리케이션에서는 **레이아웃 트리**, **뷰 메타데이터**, **패널 UI 컴포넌트**, **워크벤치 조립**을 네 개의 파일로 분리하는 구성을 권장합니다. 데이터 스키마(`.ts`)와 UI 렌더링(`.tsx`)이 섞이지 않아 관리가 단순해집니다.

::: code-group

```ts [layoutSchema.ts]
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      edgeSlot: 'left-top',
      size: 250,
      minWidth: 180,
      views: ['hierarchy']
    },
    {
      centerStage: true,
      size: 700,
      views: ['viewport', 'shader']
    },
    {
      edgeSlot: 'right-top',
      size: 280,
      minWidth: 200,
      views: ['inspector']
    }
  ]
};
```

```ts [viewsSchema.ts]
import type { RedDokiaViewSchema } from 'reddokia';
import {
  HierarchyPanel,
  ViewportPanel,
  ShaderPanel,
  InspectorPanel
} from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: '씬 계층', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: '3D 뷰포트', icon: 'Frame', component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: 'Code2', component: ShaderPanel },
  { id: 'inspector', title: '인스펙터', icon: 'Sliders', component: InspectorPanel }
];
```

```tsx [panels.tsx]
import type React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = ({ controller }) => (
  <div style={{ padding: 16 }}>
    <button onClick={() => controller.openView('shader')}>
      셰이더 탭으로 이동
    </button>
  </div>
);

export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height }) => (
  <div style={{ padding: 16 }}>
    해상도: {Math.round(width)} × {Math.round(height)} px
  </div>
);

export const ShaderPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={{ padding: 16 }}>WGSL 셰이더 편집기</div>
);

export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => (
  <div style={{ padding: 16 }}>선택 객체 속성</div>
);
```

```tsx [index.tsx]
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioWorkspace() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia
        title="Studio"
        storageKey="studio-layout-v1"
        views={viewsSchema}
        defaultLayout={layoutSchema}
      />
    </div>
  );
}
```

:::

---

## Vanilla JS / TS에서 실행하기 (`reddokia`)

순수 TypeScript/JavaScript 및 Web Components 환경에서는 기본 엔트리 `reddokia`의 `createRedDokia(container, options)`를 사용합니다. `component` 필드에 `(hostEl, ctx) => ...` 마운트 함수를 전달하면 모든 워크벤치 크롬, 120fps 새시 리사이즈, 드래그 앤 드롭, 플로팅/팝아웃, 단축키가 100% 동일하게 동작합니다.

```ts
import { createRedDokia } from 'reddokia';

const container = document.getElementById('app')!;

const instance = createRedDokia(container, {
  title: 'Vanilla Studio',
  views: [
    {
      id: 'viewport',
      title: '3D 뷰포트',
      icon: 'Box',
      component: (hostEl, ctx) => {
        const label = document.createElement('div');
        label.style.padding = '16px';
        label.textContent = `해상도: ${Math.round(ctx.width)} × ${Math.round(ctx.height)} px`;
        hostEl.appendChild(label);

        return {
          update: (nextCtx) => {
            label.textContent = `해상도: ${Math.round(nextCtx.width)} × ${Math.round(nextCtx.height)} px`;
          },
          unmount: () => {
            hostEl.innerHTML = '';
          },
        };
      },
    },
    {
      id: 'inspector',
      title: '인스펙터',
      icon: 'Sliders',
      component: (hostEl) => {
        hostEl.innerHTML = '<div style="padding:16px">속성 편집기</div>';
      },
    },
  ],
  defaultLayout: {
    type: 'row',
    children: [
      { centerStage: true, size: 720, views: ['viewport'] },
      { edgeSlot: 'right-top', size: 280, views: ['inspector'] },
    ],
  },
});

// 프로그래밍 방식 제어: instance.controller.openView('inspector')
// 정리 시: instance.destroy()
```

---

## 관련 자료

- **라이브 예제**: <a href="../../../examples/#step01-quickstart" target="_blank" rel="noopener">Step 01 · 최소 구성 입문 실행해보기 ↗</a>
- **API 명세**: [`RedDokiaProps`](../api/interfaces/RedDokiaProps) · [`RedDokiaGridProps`](../api/type-aliases/RedDokiaGridProps) · [`createRedDokia`](../api/functions/createRedDokia)

# RedDokia

React 기반 웹 도킹 레이아웃 라이브러리입니다.

## 실행 및 빌드

```bash
npm install
npm run dev        # 개발 서버 실행
npm run build:lib  # 라이브러리 빌드 (dist/)
npm test           # 테스트 실행
npm run build      # 전체 빌드
```

## 기본 사용법

```ts
// 1. layout.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layout: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 260, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport'] },
    { edgeSlot: 'right-top', size: 300, views: ['inspector'] }
  ]
};
```

```ts
// 2. views.ts
import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, InspectorPanel } from './panels';

export const views: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: 'Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];
```

```tsx
// 3. panels.tsx
import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Hierarchy</div>;
export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Viewport</div>;
export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Inspector</div>;
```

```tsx
// 4. index.tsx
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import 'reddokia/style.css';
import { layout } from './layout';
import { views } from './views';

export function App() {
  return (
    <RedDokiaWorkbench
      title="RedDokia"
      views={views}
      defaultLayout={layout}
    />
  );
}
```

## 문서

- [01. Web IDE Layout Concepts](docs/01_WEB_IDE_LAYOUT_CONCEPTS.md)
- [02. Core Engine Architecture](docs/02_CORE_ENGINE_ARCHITECTURE_SPEC.md)
- [03. Getting Started & API Guide](docs/03_GETTING_STARTED_AND_API_GUIDE.md)
- [API Reference (TypeDoc)](docs/api/index.md)

# RedDokia

WebGPU 3D 스튜디오와 차세대 웹 IDE를 위한 초고성능 React 도킹 레이아웃 엔진입니다.

- **Official Home**: https://redcamel.github.io/RedDokia/
- **Live Examples (32 Demos)**: https://redcamel.github.io/RedDokia/examples/
- **Documentation & API**: https://redcamel.github.io/RedDokia/docs/

## 실행 및 빌드

```bash
npm install
npm run dev            # 통합 개발 서버 실행 (/: 메인 홈, /examples/: 플레이그라운드, /docs/: 문서)
npm run build:lib      # 라이브러리 빌드 (dist/)
npm test               # 단위 테스트 실행
npm run build          # 로컬 전체 빌드 (dist/ + docs + dist-example/)
npm run build:pages    # GitHub Pages 단일 배포 번들 생성 (dist-pages/)
npm run preview:pages  # 로컬 GitHub Pages 서브패스(/RedDokia/) 프리뷰 서버 실행
```

## 기본 사용법 (4-File 선언형 표준)

```ts
// 1. layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    { edgeSlot: 'left-top', size: 260, views: ['hierarchy'] },
    { centerStage: true, size: 700, views: ['viewport'] },
    { edgeSlot: 'right-top', size: 300, views: ['inspector'] }
  ]
};
```

```ts
// 2. viewsSchema.ts
import type { RedDokiaViewSchema } from 'reddokia';
import { HierarchyPanel, ViewportPanel, InspectorPanel } from './panels';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: 'ListTree', component: HierarchyPanel },
  { id: 'viewport', title: 'Viewport', icon: 'Frame', component: ViewportPanel },
  { id: 'inspector', title: 'Inspector', icon: 'Sliders', component: InspectorPanel }
];
```

```tsx
// 3. panels.tsx
import type React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const HierarchyPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Hierarchy</div>;
export const ViewportPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Viewport</div>;
export const InspectorPanel: React.FC<RedDokiaViewRenderProps> = () => <div>Inspector</div>;
```

```tsx
// 4. index.tsx (코어 .rd-* 스타일 자동 내장 — 별도 CSS import 불필요)
import { RedDokiaWorkbench } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  return (
    <RedDokiaWorkbench
      title="RedDokia"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}
```

## 문서

- [01. Web IDE Layout Concepts](docs/01_WEB_IDE_LAYOUT_CONCEPTS.md)
- [02. Core Engine Architecture](docs/02_CORE_ENGINE_ARCHITECTURE_SPEC.md)
- [03. Getting Started & API Guide](docs/03_GETTING_STARTED_AND_API_GUIDE.md)
- [API Reference (TypeDoc)](docs/api/index.md)

## License

MIT

# <picture><source media="(prefers-color-scheme: dark)" srcset="./public/logo-dark.svg"><source media="(prefers-color-scheme: light)" srcset="./public/logo-light.svg"><img alt="RedDokia" src="./public/logo-dark.svg" height="36"></picture>

전문가용 웹 워크스페이스를 위한 유니버설 도킹 레이아웃 엔진입니다 (**Zero-Dependency Vanilla 코어 + React · Vue 3 · Svelte 4/5 어댑터**).
패널을 분할하거나 플로팅·외부 창으로 분리해도 화면 상태를 그대로 유지하며, 별도 스타일 설정 없이 바로 사용할 수 있습니다.

- **Official Home**: https://redcamel.github.io/RedDokia/
- **Live Examples (32 Demos)**: https://redcamel.github.io/RedDokia/examples/
- **Documentation & API (EN)**: https://redcamel.github.io/RedDokia/docs/en/
- **Documentation & API (KO)**: https://redcamel.github.io/RedDokia/docs/ko/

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
// 4. index.tsx (React 어댑터 — 바닐라는 import { createRedDokia } from 'reddokia' 사용)
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  return (
    <RedDokia
      title="RedDokia"
      views={viewsSchema}
      defaultLayout={layoutSchema}
    />
  );
}
```

## License

MIT

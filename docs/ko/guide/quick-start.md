# 3분 빠른 시작 (Quick Start)

이 문서에서는 `reddokia`를 설치하고, 사용하는 프레임워크(**React · Vue 3 · Svelte 5 · Vanilla TS**)에서 첫 워크스페이스를 3분 안에 띄우는 방법을 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step01-quickstart" target="_blank" rel="noopener">라이브 예제 실행 (`#step01-quickstart`) ↗</a>
- <a href="../../../examples/#step02-grid-vs-workbench" target="_blank" rel="noopener">`&lt;RedDokia /&gt;` vs `&lt;RedDokiaGrid /&gt;` 비교 (`#step02-grid-vs-workbench`) ↗</a>

---

## 1. 설치 및 프레임워크별 엔트리

```bash
npm install reddokia
```

사용 중인 프레임워크에 맞는 서브패스 엔트리를 import하세요. **별도의 CSS 파일을 수동으로 import할 필요가 없습니다** — 모듈 로드 시점에 `.reddokia-root` 스코프 스타일이 자동으로 주입됩니다.

| 환경 | Import 경로 | 주요 Export |
| :--- | :--- | :--- |
| **React 18 / 19** | `import { RedDokia, RedDokiaGrid } from 'reddokia/react'` | `<RedDokia />`, `<RedDokiaGrid />`, `ViewIcon` |
| **Vue 3** | `import { RedDokia, RedDokiaGrid } from 'reddokia/vue'` | `<RedDokia />`, `<RedDokiaGrid />`, `createRedDokiaVue` |
| **Svelte 4 / 5** | `import { RedDokia, RedDokiaGrid, redDokia } from 'reddokia/svelte'` | `<RedDokia />`, `<RedDokiaGrid />`, `use:redDokia` |
| **Vanilla TS / JS** | `import { createRedDokia, createRedDokiaGrid } from 'reddokia'` | `createRedDokia()`, `createRedDokiaGrid()` |

---

## 2. 필수 체크포인트: 부모 컨테이너 높이 지정

::: warning 왜 화면에 아무것도 보이지 않나요? (높이 0px 주의)
RedDokia의 루트 엘리먼트(`.reddokia-root`)는 부모 컨테이너의 `width: 100%; height: 100%; flex: 1`을 채우도록 설계되어 있습니다.
따라서 **부모 컨테이너에 명시적인 높이(`height: 100vh` 또는 Flex `flex: 1; min-height: 0`)**가 지정되어 있어야 합니다. 만약 부모 높이가 `0px`이면 콘솔에 진단 경고(`[RedDokia] Host container has 0px height...`)가 출력됩니다.
:::

```css
/* 패턴 A: 화면 전체를 워크벤치로 사용할 때 */
.workspace-host {
  width: 100vw;
  height: 100vh;
}

/* 패턴 B: 기존 앱 헤더/사이드바 내부의 Flex 영역에 넣을 때 */
.app-shell {
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.workspace-host {
  flex: 1;
  min-height: 0; /* Flex 자식이 영역을 넘치지 않도록 필수 지정 */
}
```

---

## 3. 가장 빠른 시작: 단일 파일로 바로 띄우기

복잡한 중첩 레이아웃 트리를 작성할 필요 없이, 각 뷰에 `defaultSlot`(`'left' | 'center' | 'right' | 'bottom'`)만 지정하거나 `defaultLayout: { left, center, right, bottom }` 축약 객체를 전달하면 즉시 다중 영역 IDE 워크스페이스가 완성됩니다. (`title`을 생략하면 `id`로부터 `'Scene Explorer'`처럼 제목이 자동 생성됩니다.)

::: code-group

```tsx [React (App.tsx)]
import React from 'react';
import { RedDokia, type RedDokiaViewSchema } from 'reddokia/react';

const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-explorer',
    icon: 'FolderTree',
    defaultSlot: 'left',
    component: ({ width, height }) => (
      <div style={{ padding: 16 }}>Explorer ({width}×{height}px)</div>
    ),
  },
  {
    id: 'main-editor',
    icon: 'Code2',
    defaultSlot: 'center',
    component: ({ controller }) => (
      <div style={{ padding: 16 }}>
        <h3>Main Editor</h3>
        <button onClick={() => controller.openView('inspector')}>
          Focus Inspector
        </button>
      </div>
    ),
  },
  {
    id: 'inspector',
    icon: 'Sliders',
    defaultSlot: 'right',
    component: () => <div style={{ padding: 16 }}>Inspector Panel</div>,
  },
];

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia title="My Workspace" views={VIEWS} />
    </div>
  );
}
```

```vue [Vue 3 (App.vue)]
<script setup lang="ts">
import { defineComponent, h } from 'vue';
import {
  RedDokia,
  type RedDokiaViewRenderProps,
  type RedDokiaViewSchema,
} from 'reddokia/vue';

const ExplorerPanel = defineComponent({
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { style: 'padding: 16px' }, `Explorer (${props.width}×${props.height}px)`);
  },
});

const EditorPanel = defineComponent({
  setup(props: RedDokiaViewRenderProps) {
    return () =>
      h('div', { style: 'padding: 16px' }, [
        h('h3', 'Main Editor'),
        h(
          'button',
          { onClick: () => props.controller.openView('inspector') },
          'Focus Inspector'
        ),
      ]);
  },
});

const InspectorPanel = defineComponent({
  setup() {
    return () => h('div', { style: 'padding: 16px' }, 'Inspector Panel');
  },
});

const VIEWS: RedDokiaViewSchema[] = [
  { id: 'scene-explorer', icon: 'FolderTree', defaultSlot: 'left', component: ExplorerPanel },
  { id: 'main-editor', icon: 'Code2', defaultSlot: 'center', component: EditorPanel },
  { id: 'inspector', icon: 'Sliders', defaultSlot: 'right', component: InspectorPanel },
];
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia title="My Workspace" :views="VIEWS" />
  </div>
</template>
```

```svelte [Svelte 5 (App.svelte)]
<script lang="ts">
  import { RedDokia, type RedDokiaViewSchema } from 'reddokia/svelte';
  import ExplorerPanel from './ExplorerPanel.svelte';
  import EditorPanel from './EditorPanel.svelte';
  import InspectorPanel from './InspectorPanel.svelte';

  const VIEWS: RedDokiaViewSchema[] = [
    { id: 'scene-explorer', icon: 'FolderTree', defaultSlot: 'left', component: ExplorerPanel },
    { id: 'main-editor', icon: 'Code2', defaultSlot: 'center', component: EditorPanel },
    { id: 'inspector', icon: 'Sliders', defaultSlot: 'right', component: InspectorPanel },
  ];
</script>

<div style="width: 100vw; height: 100vh;">
  <RedDokia title="My Workspace" views={VIEWS} />
</div>
```

```ts [Vanilla TS (index.ts)]
import { createRedDokia, type RedDokiaViewSchema } from 'reddokia';

const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'scene-explorer',
    icon: 'FolderTree',
    defaultSlot: 'left',
    component: (container, ctx) => {
      const render = (p = ctx) => {
        container.innerHTML = `<div style="padding:16px">Explorer (${p.width}×${p.height}px)</div>`;
      };
      render();
      return { update: render };
    },
  },
  {
    id: 'main-editor',
    icon: 'Code2',
    defaultSlot: 'center',
    component: (container, { controller }) => {
      container.innerHTML = `
        <div style="padding:16px">
          <h3>Main Editor</h3>
          <button id="focus-btn">Focus Inspector</button>
        </div>
      `;
      container
        .querySelector('#focus-btn')
        ?.addEventListener('click', () => controller.openView('inspector'));
    },
  },
  {
    id: 'inspector',
    icon: 'Sliders',
    defaultSlot: 'right',
    component: (container) => {
      container.innerHTML = `<div style="padding:16px">Inspector Panel</div>`;
    },
  },
];

const appEl = document.getElementById('app')!;
appEl.style.width = '100vw';
appEl.style.height = '100vh';

const dock = createRedDokia(appEl, {
  title: 'My Workspace',
  views: VIEWS,
});
```

:::

---

## 4. 실무 권장 아키텍처: 4-File 역할 분리 패턴

프로덕션 프로젝트에서는 유지보수성과 멀티 프레임워크 호환성을 위해 **레이아웃 구조(`layoutSchema.ts`)**, **뷰 메타데이터 레지스트리(`viewsSchema.ts`)**, **개별 패널 UI 컴포넌트(`panels`)**, **조립 엔트리(`App`)** 4개 파일로 역할을 분리하는 것을 권장합니다.

```text
src/workspace/
├── layoutSchema.ts    # 1. 순수 레이아웃 데이터 (Zone Map 또는 Split Tree)
├── viewsSchema.ts     # 2. 뷰 ID·아이콘·제약 조건 및 컴포넌트 매핑 (순수 .ts)
├── WelcomePanel.*     # 3. 프레임워크 네이티브 패널 UI (.tsx / .vue / .svelte / .ts)
└── App.*              # 4. <RedDokia /> 또는 createRedDokia() 마운트 엔트리
```

### ① `layoutSchema.ts` (4대 프레임워크 100% 공통)

평면 영역 축약 문법(`RedDokiaZoneLayoutShorthand`) 또는 정밀 분할 트리(`RedDokiaSplitSchema`)로 초기 배치를 선언합니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

// 방법 A: 간결한 평면 영역 축약 문법 (Zone Map Shorthand)
export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],
  center: ['editor'],
  right: ['inspector'],
  bottom: ['terminal'],
};
```

### ② `viewsSchema.ts` (4대 프레임워크 동일한 구조)

뷰 레지스트리 파일은 JSX나 템플릿 코드가 섞이지 않은 순수 `.ts`로 유지하고, 외부에서 import한 패널 컴포넌트를 `component` 필드에 매핑합니다.

```ts
// viewsSchema.ts
import type { RedDokiaViewSchema } from 'reddokia';
import { ExplorerPanel, EditorPanel, InspectorPanel, TerminalPanel } from './panels';

export const VIEWS: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Project Explorer',
    icon: 'FolderTree',
    defaultRole: 'tool',
    minWidth: 180,
    component: ExplorerPanel,
  },
  {
    id: 'editor',
    title: 'MainViewport.ts',
    icon: 'Code2',
    defaultRole: 'document',
    component: EditorPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: 'Sliders',
    defaultRole: 'tool',
    component: InspectorPanel,
  },
  {
    id: 'terminal',
    title: 'Terminal',
    icon: 'Terminal',
    defaultRole: 'tool',
    component: TerminalPanel,
  },
];
```

### ③ 패널 UI 컴포넌트 & ④ 조립 엔트리 (프레임워크별 네이티브 문법)

::: code-group

```tsx [React (panels.tsx & App.tsx)]
// panels.tsx
import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';

export const EditorPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  width,
  height,
  controller,
}) => (
  <div style={{ padding: 16 }}>
    <h3>{viewId} ({width}×{height}px)</h3>
    <button onClick={() => controller.splitActiveGroup('horizontal')}>
      Split Right
    </button>
  </div>
);

// App.tsx
import { RedDokia } from 'reddokia/react';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia defaultLayout={LAYOUT} views={VIEWS} storageKey="my-ide-v1" />
    </div>
  );
}
```

```vue [Vue 3 (EditorPanel.vue & App.vue)]
<!-- EditorPanel.vue -->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia/vue';

const props = defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div style="padding: 16px">
    <h3>{{ props.viewId }} ({{ props.width }}×{{ props.height }}px)</h3>
    <button @click="props.controller.splitActiveGroup('horizontal')">
      Split Right
    </button>
  </div>
</template>

<!-- App.vue -->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :defaultLayout="LAYOUT" :views="VIEWS" storageKey="my-ide-v1" />
  </div>
</template>
```

```svelte [Svelte 5 (EditorPanel.svelte & App.svelte)]
<!-- EditorPanel.svelte -->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia/svelte';

  let { viewId, width, height, controller }: RedDokiaViewRenderProps = $props();
</script>

<div style="padding: 16px;">
  <h3>{viewId} ({width}×{height}px)</h3>
  <button onclick={() => controller.splitActiveGroup('horizontal')}>
    Split Right
  </button>
</div>

<!-- App.svelte -->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';
</script>

<div style="width: 100vw; height: 100vh;">
  <RedDokia defaultLayout={LAYOUT} views={VIEWS} storageKey="my-ide-v1" />
</div>
```

```ts [Vanilla TS (panels.ts & index.ts)]
// panels.ts
import type { RedDokiaViewMountHandler } from 'reddokia';

export const EditorPanel: RedDokiaViewMountHandler = (container, initialCtx) => {
  const titleEl = document.createElement('h3');
  const splitBtn = document.createElement('button');
  splitBtn.textContent = 'Split Right';
  splitBtn.addEventListener('click', () =>
    initialCtx.controller.splitActiveGroup('horizontal')
  );

  const wrapper = document.createElement('div');
  wrapper.style.padding = '16px';
  wrapper.append(titleEl, splitBtn);
  container.appendChild(wrapper);

  const sync = (ctx = initialCtx) => {
    titleEl.textContent = `${ctx.viewId} (${ctx.width}×${ctx.height}px)`;
  };
  sync();

  return {
    update: sync,
    unmount: () => {
      container.innerHTML = '';
    },
  };
};

// index.ts
import { createRedDokia } from 'reddokia';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

createRedDokia(document.getElementById('app')!, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  storageKey: 'my-ide-v1',
});
```

:::

---

## 다음 단계

- 자주 쓰이는 2단/3컬럼/4영역 IDE/2×2 그리드 레이아웃을 바로 복사해 쓰려면 **[실전 레이아웃 레시피](./layout-recipes.md)**로 이동하세요.
- 좌측 트리와 우측 인스펙터 간에 상태를 주고받는 방법이 궁금하다면 **[패널 작성 & 상태 공유](./panels-and-state.md)**를 확인하세요.

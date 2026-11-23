# 3분 빠른 시작

> <a href="../../../examples/#quickstart" target="_self">라이브 예제에서 실행해 보기 (<code>STEP 01 · Hello World</code>)</a>

## 1. 설치

```bash
npm install reddokia
```

::: tip 스타일 자동 주입
기본 설정에서는 `RedDokia`가 마운트 시 필요한 CSS를 자동으로 `<head>`에 주입합니다. Strict CSP 환경에서 정적 CSS로 번들링하려면 [Strict CSP & 프로덕션 가이드](./security-and-csp)를 참고하세요.
:::

---

## 2. 공용 레이아웃 스키마 정의 (`layoutSchema.ts`)

`layoutSchema`는 **React · Vue · Svelte · Vanilla 4개 프레임워크에서 100% 동일하게 사용**됩니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    orientation: 'horizontal',
    children: [
      { id: 'left-group', size: 35, views: ['explorer'] },
      { id: 'main-group', size: 65, views: ['editor', 'preview'] },
    ],
  },
};
```

---

## 3. 프레임워크별 마운트

::: code-group

```tsx [React]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: () => <div>Explorer</div> },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: () => <div>Editor</div> },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: () => <div>Preview</div> },
];

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia views={views} layout={layoutSchema} />
    </div>
  );
}
```

```vue [Vue 3]
<script setup lang="ts">
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
];
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia :views="views" :layout="layoutSchema" />
  </div>
</template>
```

```svelte [Svelte 5]
<script lang="ts">
  import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';

  const views: RedDokiaViewSchema[] = [
    { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
    { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
    { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
  ];
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia {views} layout={layoutSchema} />
</div>
```

```ts [Vanilla TS]
import { RedDokia, RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import { layoutSchema } from './layoutSchema';

const views: RedDokiaViewSchema[] = [
  { id: 'explorer', title: 'Explorer', icon: RedDokiaIcons.FolderTree, component: (el) => { el.textContent = 'Explorer'; } },
  { id: 'editor', title: 'App.tsx', icon: RedDokiaIcons.FileCode, component: (el) => { el.textContent = 'Editor'; } },
  { id: 'preview', title: 'Preview', icon: RedDokiaIcons.Sparkles, component: (el) => { el.textContent = 'Preview'; } },
];

const dock = new RedDokia(document.getElementById('app')!, {
  views,
  layout: layoutSchema,
});
```

:::

::: warning 호스트 컨테이너 높이 필수
`RedDokia`는 부모 컨테이너의 `100% × 100%`를 채웁니다. 부모 요소에 `height: 100vh` 또는 `flex: 1; min-height: 0` 등 명시적 높이가 지정되어 있어야 합니다.
:::

# 프레임워크별 실전 연동 가이드

RedDokia는 `layoutSchema`와 `viewsSchema`를 **100% 동일하게 공유**하면서 각 프레임워크의 네이티브 생태계에 최적화된 4개 공식 엔트리를 제공합니다.

::: tip 라이브 예제
- <a href="../../../examples/?step=quickstart" target="_self">STEP 01–20 전체 튜토리얼에서 React · Vue 3 · Svelte 5 · Vanilla 소스 실시간 비교</a>
:::

| 프레임워크 | 엔트리포인트 | 호스팅 방식 | 컨트롤러 접근 |
| :--- | :--- | :--- | :--- |
| **React 18 / 19** | `reddokia/react` | `createPortal` (Zero-Unmount) | `useRef<RedDokiaController>` 또는 `onReady` |
| **Vue 3** | `reddokia/vue` | `<Teleport>` + Volar `DefineComponent` | `ref<RedDokiaVueExpose>` 또는 `@ready` |
| **Svelte 5** | `reddokia/svelte` | 네이티브 `mount`/`unmount` + `SvelteMap` | `onReady` 콜백 또는 `use:redDokia` |
| **Vanilla TS / JS** | `reddokia` | 순수 DOM 마운트 함수 | `new RedDokia(...)` 인스턴스 직접 호출 |

---

## React 18 / 19

- **엔트리**: `reddokia/react`
- **호스팅 방식**: React `createPortal` 기반 Zero-Unmount 포털 마운트

```tsx
import { useRef } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function App() {
  const dockRef = useRef<RedDokiaController>(null);

  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <RedDokia ref={dockRef} views={viewsSchema} layout={layoutSchema} />
    </div>
  );
}
```

### 실무 체크포인트
- **Next.js / Remix SSR**: `<RedDokia />`는 SSR 시 클라이언트 마운트와 구조가 일치하는 빈 `reddokia-react-host` 컨테이너만 반환하므로 Hydration Mismatch 경고가 발생하지 않습니다. App Router에서는 `'use client'` 지시문을 추가하세요.
- **StrictMode**: 개발 모드 이중 이펙트에서도 엔진과 포털이 안전하게 정리·재마운트됩니다.

---

## Vue 3

- **엔트리**: `reddokia/vue`
- **호스팅 방식**: Vue 3 `<Teleport>` 기반 Zero-Unmount 마운트
- **IDE 지원**: `DefineComponent<RedDokiaProps, RedDokiaVueExpose, ..., RedDokiaVueEmits>` 기반 Volar 자동완성 및 엄격 타입 체크 지원

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
</script>

<template>
  <div style="width: 100vw; height: 100vh">
    <RedDokia
      ref="dockRef"
      :views="viewsSchema"
      :layout="layoutSchema"
      @ready="(ctrl) => console.log('ready', ctrl)"
    />
  </div>
</template>
```

### 실무 체크포인트
- `viewsSchema`에 일반 `.vue` SFC 컴포넌트를 그대로 등록해 사용할 수 있습니다.
- 이벤트는 `@ready`, `@layout-change`, `@view-resize` 또는 prop 콜백(`:on-ready` 등) 양쪽 모두 지원합니다.

---

## Svelte 5

- **엔트리**: `reddokia/svelte`
- **호스팅 방식**: `svelte` 공식 `mount` / `unmount` / `onDestroy` + `svelte/reactivity` `SvelteMap` 기반 반응형 props 브릿지

```svelte
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<div style="width: 100vw; height: 100vh">
  <RedDokia views={viewsSchema} layout={layoutSchema} />
</div>
```

또는 Svelte 액션(`use:redDokia`)으로 직접 바인딩할 수도 있습니다:

```svelte
<div style="width: 100vw; height: 100vh" use:redDokia={{ views: viewsSchema, layout: layoutSchema }} />
```

### 실무 체크포인트
- `viewsSchema`에 `.svelte` 컴포넌트를 직접 전달하면 Svelte 5 `mount()`로 마운트되고, 패널 크기·활성 상태 변경 시 `SvelteMap` 프록시를 통해 세밀하게(fine-grained) 반응형 업데이트됩니다.
- `<RedDokia />`는 `onDestroy()`를 자동 등록하므로 `{#if}` 조건부 렌더링으로 언마운트되어도 리소스가 깔끔하게 해제됩니다.

---

## Vanilla TypeScript

- **엔트리**: `reddokia` (Zero-Dependency Pure ESM)
- **호스팅 방식**: 2-인자 마운트 함수 `(container, props) => ({ update?, unmount? })`

```ts
import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const dock = new RedDokia(document.getElementById('app')!, {
  views: viewsSchema,
  layout: layoutSchema,
});

// 언마운트 시
// dock.destroy();
```

### 실무 체크포인트
- `dock` 인스턴스는 `RedDokiaController`의 모든 메서드(`dock.openView(...)`, `dock.setTheme(...)` 등)를 최상위에서 직접 제공합니다.
- 뷰 마운트 핸들러에서 `{ update(nextProps), unmount() }`를 반환하면 리사이즈·활성화 변경과 탭 닫기 시점에 맞춰 자동으로 호출됩니다.

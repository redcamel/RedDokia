# 패널 작성 & 상태 공유 (Panels & State Sharing)

이 문서에서는 개별 패널 컴포넌트를 작성하는 방법과, **좌측 트리 패널에서 선택한 데이터를 중앙 뷰포트 및 우측 인스펙터 패널과 실시간으로 공유하는 실전 패턴**을 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step12-preview-tabs" target="_blank" rel="noopener">프리뷰 탭 (`#step12-preview-tabs`) ↗</a>
- <a href="../../../examples/#step15-dirty-and-badges" target="_blank" rel="noopener">Dirty 상태 & 배지 (`#step15-dirty-and-badges`) ↗</a>
- <a href="../../../examples/#step16-close-guard" target="_blank" rel="noopener">비동기 닫기 방지 모달 (`#step16-close-guard`) ↗</a>
- <a href="../../../examples/#step21-dynamic-views" target="_blank" rel="noopener">동적 탭 생성 (`#step21-dynamic-views`) ↗</a>
- <a href="../../../examples/#step22-zero-unmount" target="_blank" rel="noopener">Zero-Unmount 상태 보존 (`#step22-zero-unmount`) ↗</a>

---

## 1. 패널이 주입받는 Props (`RedDokiaViewRenderProps`)

모든 패널 컴포넌트는 프레임워크에 관계없이 동일한 `RedDokiaViewRenderProps<TParams>` 컨텍스트를 전달받습니다.

| 속성 | 타입 | 설명 |
| :--- | :--- | :--- |
| `viewId` | `string` | 현재 렌더링된 뷰 인스턴스의 고유 ID |
| `groupId` | `string \| null` | 현재 이 뷰를 담고 있는 그룹 ID (팝아웃 창일 때는 `'popout'`) |
| `width` / `height` | `number` | 솔버가 계산한 현재 패널 본문 영역의 실시간 픽셀 크기 (`px`) |
| `isActive` / `visible` | `boolean` | 그룹 내에서 현재 전면 활성 탭으로 화면에 표시 중인지 여부 |
| `params` | `TParams` | 뷰 등록 시 또는 `openView` / `updateView`로 전달된 커스텀 파라미터 객체 |
| `controller` | `RedDokiaController` | 패널 내부에서 다른 뷰를 열거나 탭 상태·레이아웃을 제어하는 컨트롤러 |

---

## 2. 패널 간 상태 공유(Cross-Panel State Sharing) 2대 정석 패턴

실제 IDE나 3D 스튜디오를 만들 때 가장 많이 묻는 질문은 **"좌측 탐색기 패널에서 항목을 클릭했을 때 우측 인스펙터 패널과 중앙 에디터가 어떻게 상태를 공유하나요?"**입니다.

### 패턴 A: 프레임워크 네이티브 반응형 스토어 공유 (가장 권장)

RedDokia의 모든 패널은 각 프레임워크의 네이티브 트리 안에 마운트되고 분할·도킹 이동 시에도 언마운트되지 않습니다(`Zero-Unmount`). 따라서 평소 사용하던 **React Context / Zustand**, **Vue `reactive()` / Pinia**, **Svelte 5 `$state` 모듈**, **Vanilla EventTarget**을 그대로 import하여 공유하면 모든 패널이 즉시 동기화됩니다.

::: code-group

```tsx [React (Context / Store)]
// workspaceStore.tsx
import React, { createContext, useContext, useState } from 'react';

const SelectionContext = createContext<{
  selectedNode: string;
  setSelectedNode: (id: string) => void;
}>({ selectedNode: 'Camera_01', setSelectedNode: () => {} });

export const useSelection = () => useContext(SelectionContext);

// TreePanel.tsx (좌측 패널)
export const TreePanel = () => {
  const { selectedNode, setSelectedNode } = useSelection();
  return (
    <div style={{ padding: 12 }}>
      {['Camera_01', 'DirectionalLight', 'HeroMesh'].map((node) => (
        <button
          key={node}
          onClick={() => setSelectedNode(node)}
          style={{ fontWeight: selectedNode === node ? 700 : 400 }}
        >
          {node}
        </button>
      ))}
    </div>
  );
};

// InspectorPanel.tsx (우측 패널)
export const InspectorPanel = () => {
  const { selectedNode } = useSelection();
  return <div style={{ padding: 12 }}>Inspecting: <strong>{selectedNode}</strong></div>;
};
```

```vue [Vue 3 (reactive Store)]
<!-- workspaceStore.ts -->
<script lang="ts">
import { reactive } from 'vue';

export const workspaceStore = reactive({
  selectedNode: 'Camera_01',
});
</script>

<!-- TreePanel.vue (좌측 패널) -->
<script setup lang="ts">
import { workspaceStore } from './workspaceStore';
const nodes = ['Camera_01', 'DirectionalLight', 'HeroMesh'];
</script>
<template>
  <div style="padding: 12px">
    <button
      v-for="node in nodes"
      :key="node"
      @click="workspaceStore.selectedNode = node"
    >
      {{ node }}
    </button>
  </div>
</template>

<!-- InspectorPanel.vue (우측 패널) -->
<script setup lang="ts">
import { workspaceStore } from './workspaceStore';
</script>
<template>
  <div style="padding: 12px">
    Inspecting: <strong>{{ workspaceStore.selectedNode }}</strong>
  </div>
</template>
```

```svelte [Svelte 5 ($state Runes)]
<!-- workspaceStore.svelte.ts -->
export const workspaceStore = $state({
  selectedNode: 'Camera_01',
});

<!-- TreePanel.svelte (좌측 패널) -->
<script lang="ts">
  import { workspaceStore } from './workspaceStore.svelte';
  const nodes = ['Camera_01', 'DirectionalLight', 'HeroMesh'];
</script>
<div style="padding: 12px;">
  {#each nodes as node}
    <button onclick={() => (workspaceStore.selectedNode = node)}>
      {node}
    </button>
  {/each}
</div>

<!-- InspectorPanel.svelte (우측 패널) -->
<script lang="ts">
  import { workspaceStore } from './workspaceStore.svelte';
</script>
<div style="padding: 12px;">
  Inspecting: <strong>{workspaceStore.selectedNode}</strong>
</div>
```

```ts [Vanilla TS (Pub/Sub Store)]
// workspaceStore.ts
type Listener = (selectedNode: string) => void;
const listeners = new Set<Listener>();
let currentSelected = 'Camera_01';

export const workspaceStore = {
  get selectedNode() {
    return currentSelected;
  },
  setSelectedNode(next: string) {
    currentSelected = next;
    listeners.forEach((fn) => fn(currentSelected));
  },
  subscribe(fn: Listener) {
    listeners.add(fn);
    fn(currentSelected);
    return () => listeners.delete(fn);
  },
};
```

:::

### 패턴 B: 뷰별 파라미터 및 탭 메타데이터 패치 (`params` & `controller.updateView`)

특정 탭 인스턴스에 귀속된 데이터(예: 열린 파일 경로, 라인 번호, 미저장 `dirty` 표시, 알림 숫자 `badge`)를 변경하고 레이아웃 스냅샷(`localStorage`)에 함께 직렬화하려면 `controller.updateView(viewId, patch)`를 사용합니다.

```ts
// 패널 내부 또는 외부에서 특정 뷰의 파라미터·배지·Dirty 상태를 즉시 갱신
controller.updateView('editor-main', {
  title: 'shader.wgsl *',
  dirty: true,
  badge: 3,
  params: { filePath: '/shaders/pbr.wgsl', line: 42 },
});
```

---

## 3. 동적 탭 생성 (`openView` + `templateId`)

코드 에디터에서 여러 파일을 새 탭으로 열거나 `+ New Terminal` 버튼으로 복수의 터미널 인스턴스를 생성할 때는, 기본 뷰의 `id`를 `templateId`로 지정하여 `controller.openView()`를 호출합니다.

```ts
// 'code-template' 뷰의 컴포넌트/아이콘을 상속받아 새로운 파일 탭을 동적으로 생성
controller.openView(`file-${Date.now()}`, {
  templateId: 'code-template',
  title: 'NewComponent.tsx',
  icon: 'FileCode',
  preview: true, // 이탤릭체 임시 프리뷰 탭으로 열기 (더블클릭 또는 수정 시 정규 탭 승격)
  params: { path: '/src/NewComponent.tsx' },
});
```

---

## 4. 미저장 탭 닫기 보호 가드 (`onBeforeCloseView`)

사용자가 탭의 `×` 버튼을 누르거나 단축키로 닫을 때 `onBeforeCloseView`가 호출됩니다.
- `false`(또는 `Promise<false>`)를 반환하면 닫기가 취소됩니다.
- 비동기 `Promise<boolean>`을 반환할 수 있으므로 브라우저 기본 `confirm` 대신 **프레임워크의 커스텀 모달 UI**를 띄워 사용자 응답을 기다릴 수 있습니다.

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  onBeforeCloseView={async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(
      `'${viewSpec.title}'에 저장하지 않은 변경사항이 있습니다. 닫으시겠습니까?`
    );
  }}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :onBeforeCloseView="async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  }"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  onBeforeCloseView={async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  }}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  onBeforeCloseView: async (viewId, viewSpec) => {
    if (!viewSpec?.dirty) return true;
    return await showCustomConfirmModal(viewSpec.title);
  },
});
```

:::

---

## 5. 120fps 고빈도 리사이즈 스트림 (`onViewResize`)

새시(구분선)를 드래그하는 동안 화면에 표시 중인 뷰의 픽셀 크기가 바뀔 때마다 `onViewResize` 콜백이 호출됩니다. WebGPU/WebGL 뷰포트나 차트 리사이즈처럼 **프레임 드랍 없이 즉각 반응해야 하는 작업**에 활용하세요.

- <a href="../../../examples/#step27-layout-history" target="_blank" rel="noopener">라이브 예제 실행 (`#step27-layout-history` — Undo/Redo & Resize) ↗</a>

```ts
onViewResize: ({ viewId, groupId, width, height, top, left }) => {
  if (viewId === 'webgpu-viewport') {
    renderer.setSize(width, height);
  }
}
```

# 쉘 · 탭 · 메뉴 커스터마이징 (Custom Slots, Tabs & Menus)

이 문서에서는 워크벤치의 **5대 커스텀 UI 슬롯**(`renderEmptyCenter`, `renderTopBarRight`, `renderStatusBarRight`, `renderGroupHeaderActions`, `renderTab`), **우클릭 컨텍스트 메뉴**, **커맨드 팔레트(`Ctrl/Cmd+K`)**, 그리고 **아이콘 시스템**을 각 프레임워크의 네이티브 문법으로 커스터마이징하는 방법을 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">빈 중앙 화면 슬롯 (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step09-shell-chrome" target="_blank" rel="noopener">상단/하단 바 슬롯 (`#step09-shell-chrome`) ↗</a>
- <a href="../../../examples/#step10-command-and-presets" target="_blank" rel="noopener">커맨드 팔레트 & 프리셋 (`#step10-command-and-presets`) ↗</a>
- <a href="../../../examples/#step18-custom-tab" target="_blank" rel="noopener">커스텀 탭 (`#step18-custom-tab`) ↗</a>
- <a href="../../../examples/#step19-header-context-menu" target="_blank" rel="noopener">그룹 헤더 액션 & 우클릭 메뉴 (`#step19-header-context-menu`) ↗</a>

---

## 1. 5대 커스텀 UI 슬롯 한눈에 보기

RedDokia는 모든 프레임워크에서 **동일한 `render*` 옵션 이름**을 사용하며, Vue 3에서는 공식 Scoped Slot(`<template #...>`) 문법도 함께 지원합니다.

| 슬롯 위치 | React / Svelte / Vanilla 옵션 | Vue 3 `<template>` 슬롯 | 주요 용도 |
| :--- | :--- | :--- | :--- |
| **빈 중앙 스테이지** | `renderEmptyCenter` | `#empty-center` | 중앙 탭이 모두 닫혔을 때 시작 화면·단축키 안내 표시 |
| **상단 바 우측** | `renderTopBarRight` | `#top-bar-right` | 빌드 실행 버튼, 사용자 프로필, 연결 상태 배지 |
| **하단 상태바 우측** | `renderStatusBarRight` | `#status-bar-right` | FPS 모니터, 브랜치명, 인코딩/해상도 표시 |
| **그룹 헤더 우측** | `renderGroupHeaderActions` | `#group-header-actions` | 각 패널 그룹 탭 바 우측에 새로고침·실행 버튼 추가 |
| **개별 탭 헤더** | `renderTab` | `#tab` | 탭에 언어 배지·상태 점·커스텀 툴팁 추가 |

---

## 2. 프레임워크별 커스텀 슬롯 작성 예제

::: code-group

```tsx [React (JSX 콜백)]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  renderTopBarRight={({ controller }) => (
    <button onClick={() => controller.openCommandPalette()}>
      Run Build
    </button>
  )}
  renderStatusBarRight={() => <span>60 FPS · WebGPU Ready</span>}
  renderEmptyCenter={({ controller }) => (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h3>열린 문서가 없습니다</h3>
      <button onClick={() => controller.openView('editor')}>
        에디터 다시 열기
      </button>
    </div>
  )}
  renderGroupHeaderActions={({ group, controller }) => (
    <button onClick={() => controller.toggleMaximizeGroup(group.id)}>
      Max
    </button>
  )}
/>
```

```vue [Vue 3 (Scoped Slots)]
<template>
  <RedDokia :defaultLayout="LAYOUT" :views="VIEWS">
    <template #top-bar-right="{ controller }">
      <button @click="controller.openCommandPalette()">Run Build</button>
    </template>

    <template #status-bar-right>
      <span>60 FPS · WebGPU Ready</span>
    </template>

    <template #empty-center="{ controller }">
      <div style="padding: 24px; text-align: center">
        <h3>열린 문서가 없습니다</h3>
        <button @click="controller.openView('editor')">
          에디터 다시 열기
        </button>
      </div>
    </template>

    <template #group-header-actions="{ group, controller }">
      <button @click="controller.toggleMaximizeGroup(group.id)">
        Max
      </button>
    </template>
  </RedDokia>
</template>
```

```svelte [Svelte 5 ({#snippet} 또는 render*)]
<script lang="ts">
  import { RedDokia, type RedDokiaController } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';
</script>

{#snippet emptyCenterView(controller: RedDokiaController)}
  <div style="padding: 24px; text-align: center;">
    <h3>열린 문서가 없습니다</h3>
    <button onclick={() => controller.openView('editor')}>
      에디터 다시 열기
    </button>
  </div>
{/snippet}

<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  renderTopBarRight={(container, controller) => {
    container.innerHTML = `<button>Run Build</button>`;
    container.querySelector('button')?.addEventListener('click', () => {
      controller.openCommandPalette();
    });
  }}
  renderStatusBarRight={(container) => {
    container.textContent = '60 FPS · WebGPU Ready';
  }}
  renderEmptyCenter={(container, controller) => {
    container.innerHTML = `
      <div style="padding:24px;text-align:center">
        <h3>열린 문서가 없습니다</h3>
        <button id="reopen-btn">에디터 다시 열기</button>
      </div>
    `;
    container
      .querySelector('#reopen-btn')
      ?.addEventListener('click', () => controller.openView('editor'));
  }}
/>
```

```ts [Vanilla TS (render*)]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  renderTopBarRight: (slotEl, controller) => {
    const btn = document.createElement('button');
    btn.textContent = 'Run Build';
    btn.onclick = () => controller.openCommandPalette();
    slotEl.appendChild(btn);
  },
  renderStatusBarRight: (slotEl) => {
    slotEl.textContent = '60 FPS · WebGPU Ready';
  },
  renderEmptyCenter: (slotEl, controller) => {
    slotEl.innerHTML = `
      <div style="padding:24px;text-align:center">
        <h3>열린 문서가 없습니다</h3>
        <button id="reopen-btn">에디터 다시 열기</button>
      </div>
    `;
    slotEl
      .querySelector('#reopen-btn')
      ?.addEventListener('click', () => controller.openView('editor'));
  },
  renderGroupHeaderActions: (slotEl, { group, controller }) => {
    const btn = document.createElement('button');
    btn.textContent = 'Max';
    btn.onclick = () => controller.toggleMaximizeGroup(group.id);
    slotEl.appendChild(btn);
  },
});
```

:::

---

## 3. 탭 우클릭 컨텍스트 메뉴 확장 (`getTabContextMenuItems`)

기본 제공되는 탭 우클릭 메뉴(오른쪽/아래로 분할, 고정, 이름 변경, 플로팅, 팝아웃, 닫기) 하단에 애플리케이션 고유 메뉴 항목을 추가할 수 있습니다.

```ts
getTabContextMenuItems: ({ viewId, groupId, viewSpec, controller }) => [
  {
    id: 'copy-view-id',
    label: `Copy ID (${viewId})`,
    icon: 'Copy',
    dividerBefore: true,
    action: () => navigator.clipboard?.writeText(viewId),
  },
  {
    id: 'float-this-tab',
    label: 'Detach to Floating Window',
    icon: 'ExternalLink',
    action: () => controller.floatView(viewId),
  },
]
```

---

## 4. 커맨드 팔레트(`Ctrl/Cmd+K`) 커스텀 명령어 등록 (`commands`)

사용자가 `Ctrl+K` (Mac은 `Cmd+K`) 또는 상단 검색창을 클릭하면 커맨드 팔레트가 열립니다. `commands` 배열을 전달하면 내장 명령어와 함께 검색·실행됩니다.

```ts
commands: [
  {
    id: 'cmd-compile-shader',
    category: 'Build',
    label: 'Compile Active WGSL Shader',
    icon: 'Sparkles',
    shortcut: 'F5',
    run: (controller) => {
      controller.openView('console');
    },
  },
]
```

---

## 5. 내장 57종 벡터 아이콘 & 커스텀 아이콘

RedDokia는 외부 아이콘 라이브러리 없이도 즉시 사용할 수 있는 **57종의 내장 SVG 아이콘**(`REDDOKIA_VIEW_ICON_NAMES`)을 포함하고 있습니다.
- 자주 쓰는 아이콘 이름: `'FolderTree'`, `'Code2'`, `'FileCode'`, `'Terminal'`, `'Sliders'`, `'Box'`, `'Layers'`, `'Sparkles'`, `'Cpu'`, `'Activity'`, `'Database'`, `'Search'`, `'GitBranch'`, `'Play'`, `'Settings'`, `'Compass'`, `'Eye'` 등
- 전체 목록은 `import { REDDOKIA_VIEW_ICON_NAMES } from 'reddokia'`로 배열 조회 및 자동완성할 수 있습니다.
- 또한 React에서는 `lucide-react` 등의 컴포넌트(`icon: Sparkles` 또는 `icon: <MySvg />`)를, Vanilla/Vue/Svelte에서는 DOM 노드 팩토리 함수(`icon: (className) => svgElement`)를 그대로 전달할 수 있습니다.

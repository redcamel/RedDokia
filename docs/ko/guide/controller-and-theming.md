# 컨트롤러 · 자동 저장 · 테마/다국어 (Controller, Persistence & Theming)

이 문서에서는 외부 버튼이나 단축키에서 워크벤치를 프로그래밍 방식으로 제어하는 **`RedDokiaController`**, 새로고침 시 레이아웃을 보존하는 **자동 저장 및 JSON 스냅샷**, 그리고 **테마 토큰과 한/영 다국어 설정**을 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step20-controller-api" target="_blank" rel="noopener">외부 컨트롤러 API (`#step20-controller-api`) ↗</a>
- <a href="../../../examples/#step25-storage-persistence" target="_blank" rel="noopener">localStorage 자동 저장 (`#step25-storage-persistence`) ↗</a>
- <a href="../../../examples/#step26-json-snapshot" target="_blank" rel="noopener">JSON 스냅샷 직렬화 (`#step26-json-snapshot`) ↗</a>
- <a href="../../../examples/#step27-layout-history" target="_blank" rel="noopener">Undo/Redo 타임머신 (`#step27-layout-history`) ↗</a>
- <a href="../../../examples/#step29-themes-and-i18n" target="_blank" rel="noopener">테마 & 다국어 (`#step29-themes-and-i18n`) ↗</a>
- <a href="../../../examples/#step30-keyboard-a11y" target="_blank" rel="noopener">키보드 단축키 & A11y (`#step30-keyboard-a11y`) ↗</a>

---

## 1. 4대 프레임워크 통합 컨트롤러 제어 (`RedDokiaController`)

React, Vue 3, Svelte 5, Vanilla TS 어디서든 **컴포넌트 Ref(또는 인스턴스)에서 바로 `openView()`, `closeView()`, `resetLayout()` 등 42개 컨트롤러 메서드를 직접 호출**하거나 `onReady` 콜백으로 전달받을 수 있습니다.

::: code-group

```tsx [React]
import React, { useRef } from 'react';
import { RedDokia, type RedDokiaController } from 'reddokia/react';

export default function App() {
  const dockRef = useRef<RedDokiaController>(null);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <header>
        <button onClick={() => dockRef.current?.openView('terminal')}>
          Open Terminal
        </button>
        <button onClick={() => dockRef.current?.resetLayout()}>
          Reset
        </button>
      </header>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokia ref={dockRef} defaultLayout={LAYOUT} views={VIEWS} />
      </div>
    </div>
  );
}
```

```vue [Vue 3]
<script setup lang="ts">
import { ref } from 'vue';
import { RedDokia, type RedDokiaVueExpose } from 'reddokia/vue';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

const dockRef = ref<RedDokiaVueExpose | null>(null);
</script>

<template>
  <div style="display: flex; flex-direction: column; height: 100vh">
    <header>
      <button @click="dockRef?.openView('terminal')">Open Terminal</button>
      <button @click="dockRef?.resetLayout()">Reset</button>
    </header>
    <div style="flex: 1; min-height: 0">
      <RedDokia ref="dockRef" :defaultLayout="LAYOUT" :views="VIEWS" />
    </div>
  </div>
</template>
```

```svelte [Svelte 5]
<script lang="ts">
  import {
    RedDokia,
    type RedDokiaSvelteComponentInstance,
  } from 'reddokia/svelte';
  import { LAYOUT } from './layoutSchema';
  import { VIEWS } from './viewsSchema';

  let dockRef: RedDokiaSvelteComponentInstance | undefined = $state();
</script>

<div style="display: flex; flex-direction: column; height: 100vh;">
  <header>
    <button onclick={() => dockRef?.openView('terminal')}>Open Terminal</button>
    <button onclick={() => dockRef?.resetLayout()}>Reset</button>
  </header>
  <div style="flex: 1; min-height: 0;">
    <RedDokia bind:this={dockRef} defaultLayout={LAYOUT} views={VIEWS} />
  </div>
</div>
```

```ts [Vanilla TS]
import { createRedDokia } from 'reddokia';
import { LAYOUT } from './layoutSchema';
import { VIEWS } from './viewsSchema';

const dock = createRedDokia(document.getElementById('app')!, {
  defaultLayout: LAYOUT,
  views: VIEWS,
});

// 인스턴스에서 직접 모든 RedDokiaController 메서드 호출 가능
dock.openView('terminal');
dock.resetLayout();
```

:::

### 자주 쓰는 `RedDokiaController` 핵심 메서드 요약

| 카테고리 | 메서드 | 설명 |
| :--- | :--- | :--- |
| **뷰 & 탭** | `openView(viewId, options?)` | 등록된 뷰 또는 동적 뷰를 열고 포커스 이동 |
| | `closeView(viewId)` | 뷰 닫기 (`onBeforeCloseView` 가드 준수) |
| | `updateView(viewId, patch)` | 탭 `title`, `badge`, `dirty`, `params` 런타임 패치 |
| | `togglePinView(viewId)` / `setViewDirty(viewId, dirty)` | 탭 고정(Pin) 토글 / 미저장(Dirty) 표시 제어 |
| **분할 & 도킹** | `splitActiveGroup('horizontal' \| 'vertical')` | 현재 포커스된 그룹을 우측 또는 하단으로 분할 |
| | `dockViewToGroup(viewId, targetGroupId, zone)` | 뷰를 특정 그룹의 `'left' \| 'right' \| 'top' \| 'bottom' \| 'center'`로 도킹 |
| | `dockViewToEdge(viewId, slot)` | 뷰를 외곽 `EdgeSlot`으로 도킹 |
| | `toggleMaximizeGroup(groupId?)` | 지정 그룹(또는 활성 그룹) 전체 최대화(Zen Mode) 토글 |
| **사이드바 & 드로어** | `toggleEdgeSlot(slot)` | 특정 `EdgeSlot` 패널 열기/접기 토글 |
| | `toggleEdgeSlotDrawer(slot)` | 고정 도킹 ↔ 슬라이드 오버 드로어 모드 전환 |
| **플로팅 & 팝아웃** | `floatView(viewId, rect?)` / `floatGroup(groupId, rect?)` | 뷰 또는 그룹을 플로팅 창으로 분리 |
| | `popoutView(viewId, rect?)` / `popoutGroup(groupId, rect?)` | 별도 OS 브라우저 창(`window.open`)으로 분리 |
| **히스토리 & 스냅샷** | `undoLayout()` / `redoLayout()` | 레이아웃 구조 변경 실행 취소 / 다시 실행 |
| | `exportLayoutJson()` / `importLayoutJson(json)` | 현재 레이아웃을 JSON 문자열로 내보내기 / 복원 |
| | `resetLayout()` | 초기 `defaultLayout`으로 완전 초기화 |
| **테마 & 로케일** | `setTheme(themeId)` / `setLocale('ko' \| 'en')` | 런타임 테마 및 표시 언어 즉시 변경 |

---

## 2. `localStorage` 자동 저장 (`storageKey`) & JSON 직렬화

`storageKey`만 지정하면 사용자가 조정한 분할 비율, 열린 탭, 플로팅 창 좌표, 드로어 설정, 활성 테마가 `localStorage`에 자동 저장되며 새로고침 시 그대로 복원됩니다.
앱 배포 후 기본 레이아웃 구조를 강제로 갱신하고 싶다면 `storageVersion` 숫자를 올리면 됩니다.

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  storageKey="my-studio-layout"
  storageVersion={2} // 버전 변경 시 이전 스냅샷 대신 새 defaultLayout으로 안전하게 마이그레이션
/>
```

서버 DB나 파일로 사용자 레이아웃을 저장·불러오려면 컨트롤러의 직렬화 메서드를 사용하세요:
```ts
const snapshotJson = dock.exportLayoutJson();
// 나중에 복원할 때:
const ok = dock.importLayoutJson(snapshotJson);
```

---

## 3. 워크스페이스 레이아웃 프리셋 (`presets`)

상단 `Layout` 메뉴와 커맨드 팔레트(`Ctrl+K`)에서 클릭 한 번으로 전환할 수 있는 작업 모드별 레이아웃 프리셋을 등록할 수 있습니다.

```ts
presets: [
  {
    id: 'coding-mode',
    label: 'Coding Layout',
    description: '좌측 파일 트리 + 중앙 에디터 + 하단 터미널',
    layout: {
      left: ['explorer'],
      center: ['editor'],
      bottom: ['terminal'],
    },
  },
  {
    id: 'debug-mode',
    label: '3D Debug Layout',
    description: '중앙 뷰포트 + 우측 인스펙터 집중 모드',
    themeId: 'midnight', // 프리셋 전환 시 테마도 함께 변경 가능 (선택)
    layout: {
      center: ['viewport'],
      right: ['inspector'],
    },
  },
]
```

---

## 4. 테마 토큰(`themes` / `customTheme`) & 다국어(`locale`)

### 내장 테마 및 커스텀 브랜드 컬러 덮어쓰기
기본 제공되는 테마(`'dark'`, `'light'`, `'midnight'`, `'cyberpunk'`, `'forest'`, `'sunset'`)를 `defaultThemeId`로 선택하거나, `customTheme`으로 브랜드 강조색·모서리 곡률·아일랜드 간격(`islandGap`)을 즉석에서 커스터마이징할 수 있습니다.

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  defaultThemeId="dark"
  customTheme={{
    islandGap: 6,
    islandRadius: '10px',
    accent: '#6366f1',
    shellBg: '#0b0d13',
    editorBg: '#11141d',
  }}
/>
```

### 한국어 / 영어 다국어 전환 및 부분 문구 커스터마이징
`locale: 'ko' | 'en'`으로 전체 메뉴·툴팁·토스트 언어를 설정하고, `localeStrings`로 원하는 문구만 덮어쓸 수 있습니다.

```tsx
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  locale="ko"
  localeStrings={{
    emptyCenterMessage: '좌측 탐색기에서 파일을 선택해 편집을 시작하세요.',
    searchCommandPlaceholder: '명령어 또는 패널 검색 (Ctrl+K)...',
  }}
/>
```

---

## 5. 내장 키보드 단축키 및 접근성 (A11y)

`enableShortcuts={true}`(기본값)일 때 다음 단축키가 즉시 동작합니다:

| 단축키 | 동작 |
| :--- | :--- |
| `Ctrl/Cmd + K` 또는 `Ctrl/Cmd + Shift + P` | 커맨드 팔레트 열기 |
| `Ctrl + Tab` | 최근 사용한 탭(MRU) 빠른 전환기(`Quick Switcher`) 열기 |
| `Alt + Z` | 현재 활성 그룹 전체 최대화(`Zen Mode`) 토글 |
| `Ctrl/Cmd + Alt + Z` / `Ctrl/Cmd + Alt + Y` | 레이아웃 변경 실행 취소(`Undo`) / 다시 실행(`Redo`) |
| `Alt + Arrow (←/→/↑/↓)` | 인접한 상·하·좌·우 도킹 그룹으로 포커스 이동 |
| 새시 포커스 후 `Arrow (←/→/↑/↓)` | 키보드만으로 분할 비율 정밀 리사이즈 (`Shift` 함께 누르면 가속) |

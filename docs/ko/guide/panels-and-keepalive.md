# 패널 · Keep-Alive · 리사이즈 이벤트

::: tip 라이브 예제
- <a href="../../../examples/?step=floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · OS 팝아웃 &amp; Keep-Alive</a>
- <a href="../../../examples/?step=view-resize-and-geometry" target="_self">STEP 17 · 외부 리사이즈 (onViewResize)</a>
- <a href="../../../examples/?step=controller-and-dynamic-views" target="_self">STEP 18 · 외부에서 RedDokia 제어</a>
- <a href="../../../examples/?step=redgpu-webgpu-studio" target="_self">SHOWCASE 03 · Simple 3D Studio - RedGPU</a>
- <a href="../../../examples/?step=threejs-3d-studio" target="_self">SHOWCASE 04 · Simple 3D Studio - Three.js</a>
:::

## 1. Keep-Alive (DOM 리페어런팅)

각 뷰는 영구 호스트 DOM(`div.rd-view-host`)을 유지하며, 분할·플로팅·팝아웃 이동 시 언마운트 없이 DOM만 이동(`Element.moveBefore()` 우선)합니다.

```text
[div.rd-view-host (마운트 1회 · React Portal / Vue Teleport / Svelte mount)]
        │
        ├──▶ Docked Split Group    (DOM 이동 · 언마운트 0)
        ├──▶ Floating Window       (DOM 이동 · 언마운트 0)
        └──▶ OS Browser Pop-out    (adoptNode 이동 · 언마운트 0)
```

::: tip 상태 손실 0
React/Vue/Svelte 내부 상태, WebGPU/WebGL 캔버스, 비디오 재생, 폼 입력값이 분할·플로팅·멀티 모니터 팝아웃 왕복 중에도 그대로 유지됩니다.
:::

## 2. 뷰 렌더 Props (`RedDokiaViewRenderProps`)

모든 뷰 컴포넌트는 아래 props를 받습니다.

| Prop | 타입 | 설명 |
| :--- | :--- | :--- |
| `viewId` | `string` | 뷰 고유 ID |
| `viewSchema` | `RedDokiaViewSchema` | 활성 뷰 스키마 (`updateView` 런타임 패치 반영) |
| `groupId` | `string` | 소속 도킹 그룹 또는 플로팅 창 ID |
| `active` | `boolean` | 현재 그룹에서 활성 선택된 탭 여부 |
| `visible` | `boolean` | 현재 화면에 표시 중인지 여부 (접힌 EdgeBar·비활성 탭이면 `false`) |
| `isFloating` | `boolean` | 앱 내부 플로팅 창에 분리되어 있는지 여부 |
| `isPopout` | `boolean` | OS 네이티브 팝아웃 창에 분리되어 있는지 여부 |
| `width` / `height` | `number` | 솔버가 계산한 뷰 본문 픽셀 크기 |
| `params` | `TParams` | 커스텀 파라미터 객체 (예: `{ entityId: 42 }`) |
| `layoutState` | `RedDokiaLayoutState` | 반응형 워크벤치 상태 (`themeId`, `activeGroupId`, `rootGrid` 등) |
| `geometry` | `RedDokiaSolvedGeometry` | 전체 지오메트리 맵 (`viewRects`, `groupRects`, `sashes`) |
| `controller` | `RedDokiaController` | 명령형 워크벤치 컨트롤러 |

## 3. 동적 파라미터 탭 (`templateId` + `params`)

공용 템플릿 뷰를 등록해 런타임에 파라미터가 다른 인스턴스를 생성합니다.

```ts
controller.openView('entity-dragon', {
  templateId: 'entity-detail',
  title: 'Dragon Boss',
  params: { entityId: 'dragon', hp: 9999 },
});
```

## 4. 외부 리사이즈 이벤트 (`onViewResize`)

표시 중인 뷰의 크기가 바뀌면 프레임당 1회 `viewId` 키 맵(`Readonly<Record<string, RedDokiaResizeEvent>>`)을 전달하며, 각 이벤트의 `element`로 호스트 DOM 내 `canvas` 등에 바로 접근할 수 있습니다.

| 필드 | 타입 | 설명 |
| :--- | :--- | :--- |
| `viewId` / `groupId` | `string` | 크기가 변경된 뷰 및 호스트 그룹 ID |
| `left` / `top` | `number` | 워크벤치 스테이지 기준 좌표 (px) |
| `width` / `height` | `number` | 계산된 픽셀 너비/높이 (px) |
| `element` | `HTMLElement \| null` | 영구 `div.rd-view-host` DOM 엘리먼트 (도킹·플로팅·팝아웃 공통) |

::: code-group

```tsx [React]
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => {
    const evt = events['live-canvas'];
    if (!evt) return;
    const canvas = evt.element?.querySelector('canvas');
    // evt.width, evt.height 또는 canvas.clientWidth로 외부 렌더러 동기화
  }}
/>
```

```vue [Vue 3]
<template>
  <RedDokia
    :views="views"
    :layout="layout"
    @view-resize="(events) => handleResize(events)"
  />
</template>
```

```svelte [Svelte 5]
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => handleResize(events)}
/>
```

```ts [Vanilla TS]
const dock = new RedDokia(container, {
  views,
  layout,
  onViewResize(events) {
    const evt = events['live-canvas'];
    if (evt?.element) {
      const canvas = evt.element.querySelector('canvas');
      // 외부 WebGPU / 차트 뷰포트 동기화
    }
  },
});
```

:::

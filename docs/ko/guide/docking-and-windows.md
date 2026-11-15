# 엣지 드로어 · 플로팅 · 팝아웃 (Docking, Drawers & Pop-out)

이 문서에서는 워크벤치 외곽 5개 슬롯(`EdgeSlot`), 중앙 영역을 가리지 않고 열리는 **슬라이드 오버 드로어(`edgeDrawerSlots`)**, 뷰포트 위를 자유롭게 떠다니는 **플로팅 창**, 그리고 세컨드 모니터로 분리하는 **네이티브 팝아웃 창(`window.open`)**을 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step06-edge-slots" target="_blank" rel="noopener">외곽 5-Slot 도킹 (`#step06-edge-slots`) ↗</a>
- <a href="../../../examples/#step07-slide-over-drawers" target="_blank" rel="noopener">슬라이드 오버 드로어 (`#step07-slide-over-drawers`) ↗</a>
- <a href="../../../examples/#step11-compass-docking" target="_blank" rel="noopener">5방향 나침반 도킹 (`#step11-compass-docking`) ↗</a>
- <a href="../../../examples/#step23-floating-windows" target="_blank" rel="noopener">플로팅 창 (`#step23-floating-windows`) ↗</a>
- <a href="../../../examples/#step24-popout-window" target="_blank" rel="noopener">멀티 모니터 팝아웃 (`#step24-popout-window`) ↗</a>

---

## 1. 외곽 5-Slot 사이드바 도킹 (`EdgeSlot`)

`<RedDokia />`는 좌·우 외곽 `EdgeBar`와 하단 `StatusBar`에 자동으로 연결되는 5개의 고정 슬롯(`EdgeSlot`)을 제공합니다:
- 좌측 상단: `'left-top'`
- 좌측 하단: `'left-bottom'`
- 우측 상단: `'right-top'`
- 우측 하단: `'right-bottom'`
- 하단 전체: `'bottom'`

```ts
// 방법 1: 평면 영역 축약 문법으로 5개 슬롯을 한 번에 선언
export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],       // 'left-top'
  leftBottom: ['outline'],  // 'left-bottom'
  center: ['viewport'],     // 중앙 문서 스테이지
  right: ['inspector'],     // 'right-top'
  rightBottom: ['history'], // 'right-bottom'
  bottom: ['terminal'],     // 'bottom'
};

// 방법 2: 런타임에 특정 뷰를 원하는 EdgeSlot으로 즉시 도킹
controller.dockViewToEdge('terminal', 'bottom');
controller.toggleEdgeSlot('left-top'); // 열기 / 접기 토글
```

---

## 2. 슬라이드 오버 드로어 모드 (`edgeDrawerSlots`)

기본적으로 `EdgeSlot` 그룹은 메인 그리드 공간을 분할(Pinned)하여 차지합니다.
특정 슬롯을 `edgeDrawerSlots`에 지정하면, 메인 뷰포트 크기를 전혀 줄이지 않고 **화면 위에 부드럽게 슬라이드 오버레이(Slide-Over Drawer)로 열리고 외부 클릭 시 자동으로 닫힙니다.**

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :edgeDrawerSlots="['right-top', 'bottom']"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  edgeDrawerSlots={['right-top', 'bottom']}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  edgeDrawerSlots: ['right-top', 'bottom'],
});
```

:::

런타임에도 사용자가 패널 헤더의 핀/드로어 아이콘을 클릭하거나 컨트롤러 API로 즉시 전환할 수 있습니다:
```ts
controller.toggleEdgeSlotDrawer('right-top');
```

---

## 3.Zero-Unmount 플로팅 창 (Floating Windows)

패널 탭이나 그룹 헤더를 드래그하여 허공에 놓거나(`Alt` 키를 누른 채 드래그하면 도킹 스냅 없이 즉시 플로팅 분리), 우클릭 메뉴 / 컨트롤러 API를 호출하면 그리드 위에 떠 있는 **플로팅 윈도우**로 분리됩니다.

- **8방향 테두리/모서리 리사이즈** 및 스냅 가이드 지원
- **타이틀바 더블클릭 / 버튼으로 접기(Roll-up)** 및 **전체 최대화(Maximize)** 지원
- 다른 플로팅 창의 탭 바로 드래그하여 **다중 탭 플로팅 창으로 병합** 가능

```ts
// 특정 뷰를 지정한 좌표(px)의 플로팅 창으로 분리
controller.floatView('shader-preview', {
  left: 160,
  top: 100,
  width: 520,
  height: 360,
});

// 그룹 전체(다중 탭 포함)를 통째로 플로팅 창으로 분리
controller.floatGroup('group-inspector', {
  left: 240,
  top: 120,
  width: 420,
  height: 500,
});

// 플로팅 창의 뷰를 다시 메인 그리드로 재도킹
controller.redockFloatingView('shader-preview');
```

---

## 4. 멀티 모니터 브라우저 팝아웃 창 (`window.open` Portal)

듀얼 모니터 환경에서 프리뷰 화면이나 로그 모니터를 아예 별도의 OS 브라우저 창으로 띄우고 싶을 때 사용합니다.
- 메인 워크벤치의 모든 CSS 변수(테마 토큰)와 스타일시트가 팝아웃 창으로 **실시간 자동 미러링**됩니다.
- 팝아웃 창에서도 **동일한 DOM 호스트(`hostEl`)를 그대로 이동**시키므로 내부 상태와 `<canvas>`가 초기화되지 않습니다.
- 사용자가 팝아웃 브라우저 창의 닫기(`X`) 버튼을 누르면 **자동으로 원래 메인 워크벤치 그리드로 복귀**합니다.

```ts
// 1. 단일 뷰를 별도 OS 브라우저 창으로 팝아웃
controller.popoutView('webgpu-viewport', { width: 960, height: 640 });

// 2. 탭 그룹 전체를 다중 탭 팝아웃 창으로 분리
controller.popoutGroup('group-logs', { width: 840, height: 540 });

// 3. 팝아웃된 뷰를 메인 워크벤치로 다시 불러들이기
controller.dockBackPopoutView('webgpu-viewport');
```

::: tip 브라우저 팝업 차단 주의
`popoutView()`와 `popoutGroup()`은 내부적으로 `window.open()`을 호출하므로, 반드시 사용자의 버튼 클릭(`onClick`) 핸들러 내부에서 호출해야 브라우저 팝업 차단기에 막히지 않습니다.
:::

# 실전 레이아웃 레시피 (Layout Recipes)

이 문서에서는 RedDokia의 레이아웃 모델을 1분 만에 이해하고, 실무에서 가장 많이 쓰이는 **4가지 표준 레이아웃 스키마**를 바로 복사해 적용할 수 있도록 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step03-splits-and-ratios" target="_blank" rel="noopener">수평·수직 다중 분할 (`#step03-splits-and-ratios`) ↗</a>
- <a href="../../../examples/#step04-fixed-and-minmax" target="_blank" rel="noopener">고정 폭 & 최소/최대 제약 (`#step04-fixed-and-minmax`) ↗</a>
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">중앙 스테이지 보호 (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">반응형 자동 접힘 (`#step28-responsive-collapse`) ↗</a>

---

## 1. 1분 만에 이해하는 레이아웃 선언 2가지 방식

RedDokia의 `defaultLayout`은 **평면 영역 축약 문법(Zone Map Shorthand)**과 **정밀 중첩 분할 트리(`RedDokiaSplitSchema`)** 두 가지를 모두 수용합니다.

### 방법 A: 평면 영역 축약 문법 (`RedDokiaZoneLayoutShorthand`)
가장 빠르게 좌·우·하단·중앙 워크스페이스를 구성할 때 사용합니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],           // 좌측 상단 사이드바 (edgeSlot: 'left-top')
  leftBottom: ['outline'],      // 좌측 하단 사이드바 (edgeSlot: 'left-bottom', 선택)
  center: ['editor', 'preview'],// 중앙 문서 작업 영역 (centerStage: true)
  right: ['inspector'],         // 우측 상단 사이드바 (edgeSlot: 'right-top')
  rightBottom: ['history'],     // 우측 하단 사이드바 (edgeSlot: 'right-bottom', 선택)
  bottom: ['terminal', 'logs'], // 하단 도구 패널 (edgeSlot: 'bottom')
};
```

### 방법 B: 정밀 중첩 분할 트리 (`RedDokiaSplitSchema`)
초기 분할 비율(`size`), 고정 픽셀 폭(`fixed: true`), 최소/최대 크기 제약(`minSize`, `maxSize`), 다중 에디터 분할을 세밀하게 제어할 때 사용합니다. 트리는 오직 2가지 노드로만 이루어집니다:
- **분할 컨테이너**: `type: 'row'` (좌→우 가로 배치) 또는 `type: 'col'` (상→하 세로 배치)
- **탭 그룹**: `views: ['view-id']` 배열을 가진 리프(Leaf) 노드

---

## 2. 복사해서 바로 쓰는 4대 실전 레시피

### Recipe 1: 2-Column 고정 사이드바 + 메인 에디터
좌측 탐색기는 창 크기가 변해도 `240px` 고정 폭(`fixed: true`)을 유지하고, 우측 에디터(`centerStage: true`)가 나머지 공간을 모두 차지합니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const TWO_COLUMN_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'sidebar-left',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 240,
      minSize: 180,
      maxSize: 400,
      fixed: true, // 윈도우 리사이즈 시 240px 폭 유지
      snap: true,  // 최소 크기 이하로 드래그 시 자동 접힘
      views: ['explorer', 'search'],
      activeView: 'explorer',
    },
    {
      id: 'editor-main',
      role: 'document',
      centerStage: true, // 모든 탭을 닫아도 빈 영역이 삭제되지 않고 유지됨
      size: 960,
      views: ['welcome', 'code-editor'],
      activeView: 'code-editor',
    },
  ],
};
```

---

### Recipe 2: 3-Column 3D / 미디어 스튜디오
좌측 씬 계층 트리, 중앙 3D 뷰포트(상) + 타임라인(하), 우측 속성 인스펙터로 구성된 스튜디오 레이아웃입니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const STUDIO_3COL_LAYOUT: RedDokiaLayoutSchema = {
  type: 'row',
  children: [
    {
      id: 'group-hierarchy',
      role: 'tool',
      edgeSlot: 'left-top',
      size: 240,
      minSize: 180,
      views: ['scene-tree', 'asset-browser'],
    },
    {
      type: 'col',
      id: 'split-center',
      centerStage: true,
      size: 720,
      children: [
        {
          id: 'group-viewport',
          role: 'document',
          centerStage: true,
          size: 720,
          views: ['webgpu-viewport', 'shader-graph'],
        },
        {
          id: 'group-timeline',
          role: 'tool',
          edgeSlot: 'bottom',
          size: 280,
          minSize: 140,
          views: ['timeline', 'console'],
        },
      ],
    },
    {
      id: 'group-inspector',
      role: 'tool',
      edgeSlot: 'right-top',
      size: 280,
      minSize: 220,
      views: ['inspector', 'materials'],
    },
  ],
};
```

---

### Recipe 3: 5-Slot 풀 IDE 워크벤치
좌측 상/하단(`left-top`, `left-bottom`), 중앙 에디터, 하단 터미널(`bottom`), 우측 AI 어시스턴트(`right-top`)를 모두 갖춘 표준 IDE 레이아웃입니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const FULL_IDE_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer', 'git'],
  leftBottom: ['outline'],
  center: ['app-tsx', 'readme-md'],
  right: ['ai-assistant', 'inspector'],
  bottom: ['terminal', 'problems', 'output'],
};
```

---

### Recipe 4: 2×2 대시보드 그리드 (`<RedDokiaGrid />` + 2D 코너 리사이즈)
외곽 툴바 없이 순수 분할 그리드(`<RedDokiaGrid />`)로 4분할 모니터링 대시보드를 구성합니다. 중앙 십자 교차점을 드래그하면 **가로·세로 4개 패널의 크기가 동시에 조절**됩니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const DASHBOARD_2X2_LAYOUT: RedDokiaLayoutSchema = {
  type: 'col',
  children: [
    {
      type: 'row',
      size: 500,
      children: [
        { id: 'quad-tl', size: 500, views: ['cpu-metrics'] },
        { id: 'quad-tr', size: 500, views: ['memory-metrics'] },
      ],
    },
    {
      type: 'row',
      size: 500,
      children: [
        { id: 'quad-bl', size: 500, views: ['network-io'] },
        { id: 'quad-br', size: 500, views: ['live-logs'] },
      ],
    },
  ],
};
```

---

## 3. 그룹 & 크기 제약 옵션 요약표

| 속성 | 적용 대상 | 설명 |
| :--- | :--- | :--- |
| `size` (또는 `weight`) | Split / Group | 형제 노드 간의 상대 비율 가중치 또는 초기 픽셀 크기 (예: `240`, `760`) |
| `fixed: true` | Split / Group | 브라우저 창 리사이즈 시 해당 노드의 픽셀 크기를 고정하고 중앙 스테이지가 신축을 흡수 |
| `minSize` / `maxSize` | Split / Group | 부모 분할 축 기준 최소/최대 허용 크기 (`px`) |
| `minWidth` / `maxWidth` | Group / ViewSpec | 분할 방향과 무관하게 보장할 최소/최대 가로 너비 (`px`) |
| `minHeight` / `maxHeight` | Group / ViewSpec | 분할 방향과 무관하게 보장할 최소/최대 세로 높이 (`px`) |
| `snap: true` | Split / Group | 새시를 최소 크기 너머로 드래그했을 때 `0px`로 즉시 스냅 접힘 |
| `centerStage: true` | Split / Group | 마지막 탭을 닫아도 그룹이 사라지지 않고 빈 화면(`renderEmptyCenter`)을 유지 |
| `showHeader: false` | Group | 탭 헤더 바를 숨기고 컨텐츠만 꽉 차게 렌더링 (크롬리스 뷰포트/툴바용, <a href="../../../examples/#step08-headerless-and-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |
| `locked: true` | Group | 해당 그룹의 탭 닫기·드래그 이탈·외부 탭 드롭을 잠금 (<a href="../../../examples/#step08-headerless-and-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |

---

## 4. 좁은 화면 반응형 자동 접힘 (`responsiveCollapse`)

노트북이나 태블릿처럼 컨테이너 폭이 좁아졌을 때 우측 → 좌측 → 하단 도구 패널 순서로 자동 접히고, 화면이 다시 넓어지면 원래 상태로 자동 복원됩니다.

::: code-group

```tsx [React]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 1100, // 1100px 미만에서 우측 사이드바 자동 접힘
    leftCollapseWidth: 860,   // 860px 미만에서 좌측 사이드바 자동 접힘
    bottomCollapseHeight: 560 // 높이 560px 미만에서 하단 패널 자동 접힘
  }}
/>
```

```vue [Vue 3]
<RedDokia
  :defaultLayout="LAYOUT"
  :views="VIEWS"
  :responsiveCollapse="{
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  }"
/>
```

```svelte [Svelte 5]
<RedDokia
  defaultLayout={LAYOUT}
  views={VIEWS}
  responsiveCollapse={{
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  }}
/>
```

```ts [Vanilla TS]
createRedDokia(container, {
  defaultLayout: LAYOUT,
  views: VIEWS,
  responsiveCollapse: {
    enabled: true,
    rightCollapseWidth: 1100,
    leftCollapseWidth: 860,
    bottomCollapseHeight: 560,
  },
});
```

:::

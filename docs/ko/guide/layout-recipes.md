# 실전 레이아웃 레시피 (Layout Recipes)

이 문서에서는 RedDokia의 **통합 Zone 스키마(`{ left, leftBottom, center, right, rightBottom, bottom }`)**를 1분 만에 이해하고, 실무에서 가장 많이 쓰이는 **4가지 표준 레이아웃**을 바로 복사해 적용할 수 있도록 안내합니다.

**관련 라이브 예제**
- <a href="../../../examples/#step02-basic-split" target="_blank" rel="noopener">가로·세로 분할 (`#step02-basic-split`) ↗</a>
- <a href="../../../examples/#step03-nested-corner" target="_blank" rel="noopener">4분할 대시보드 & 십자(+) 리사이즈 (`#step03-nested-corner`) ↗</a>
- <a href="../../../examples/#step04-constraints-fixed" target="_blank" rel="noopener">고정 폭 & 최소/최대 제약 (`#step04-constraints-fixed`) ↗</a>
- <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">중앙 스테이지 보호 (`#step05-center-stage`) ↗</a>
- <a href="../../../examples/#step28-responsive-collapse" target="_blank" rel="noopener">반응형 자동 접힘 (`#step28-responsive-collapse`) ↗</a>

---

## 1. 1분 만에 마스터하는 통합 Zone 스키마 3단계 확장법

RedDokia는 복잡한 중첩 트리를 직접 조립할 필요 없이 **`{ left, leftBottom, center, right, rightBottom, bottom }`** 하나의 일관된 문법으로 단순 배치부터 세밀한 크기 제약·내부 다중 분할까지 모두 표현합니다.

### 1단계: 뷰 ID 배열만으로 즉시 배치
가장 빠르게 좌·우·하단·중앙 워크스페이스를 구성합니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],            // 좌측 상단 사이드바
  leftBottom: ['outline'],       // 좌측 하단 사이드바 (선택)
  center: ['editor', 'preview'], // 중앙 메인 작업 영역 (모든 탭을 닫아도 유지됨)
  right: ['inspector'],          // 우측 상단 사이드바
  rightBottom: ['history'],      // 우측 하단 사이드바 (선택)
  bottom: ['terminal', 'logs'],  // 하단 콘솔/도구 영역
};
```

### 2단계: 필요한 영역에만 옵션 객체(`size`, `fixed`, `minSize`, `snap`) 지정
특정 사이드바의 초기 폭이나 고정 여부만 바꾸고 싶다면, 해당 영역 값만 객체로 작성합니다.

```ts
export const CONSTRAINED_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer', 'search'],
    size: 240,
    minSize: 180,
    maxSize: 400,
    fixed: true, // 창 크기가 바뀌어도 240px 폭 고정
    snap: true,  // 끝까지 밀면 0px로 자동 접힘
  },
  center: ['editor'],
};
```

### 3단계: 특정 영역 내부를 한 번 더 쪼개야 할 때만 `row` / `col` 사용
중앙 에디터를 좌·우 2분할로 시작하는 등 영역 내부 세분화가 필요할 때만 해당 영역 안에 `type: 'row'`(좌우) 또는 `type: 'col'`(상하)을 넣습니다.

```ts
export const SPLIT_CENTER_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer'],
  center: {
    type: 'row',
    children: [['code-editor'], ['live-preview']],
  },
  bottom: ['terminal'],
};
```

---

## 2. 복사해서 바로 쓰는 4대 실전 레시피

### Recipe 1: 2-Column 고정 사이드바 + 메인 에디터
좌측 탐색기는 창 크기가 변해도 `240px` 고정 폭(`fixed: true`)을 유지하고, 중앙 에디터(`center`)가 나머지 공간을 모두 차지합니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const TWO_COLUMN_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['explorer', 'search'],
    activeView: 'explorer',
    size: 240,
    minSize: 180,
    maxSize: 400,
    fixed: true, // 윈도우 리사이즈 시 240px 폭 유지
    snap: true,  // 최소 크기 이하로 드래그 시 자동 접힘
  },
  center: {
    views: ['welcome', 'code-editor'],
    activeView: 'code-editor',
  },
};
```

---

### Recipe 2: 3-Column 3D / 미디어 스튜디오
좌측 씬 계층 트리(`left`) + 렌더 그래프(`leftBottom`), 중앙 3D 뷰포트(`center`), 하단 타임라인/에셋(`bottom`), 우측 속성 인스펙터(`right`)로 구성된 스튜디오 레이아웃입니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const STUDIO_3COL_LAYOUT: RedDokiaLayoutSchema = {
  left: {
    views: ['scene-tree', 'asset-browser'],
    size: 250,
    minSize: 180,
    snap: true,
  },
  leftBottom: ['render-graph'],
  center: {
    views: ['webgpu-viewport', 'shader-graph'],
    minSize: 360,
  },
  bottom: {
    views: ['timeline', 'console'],
    minSize: 140,
    snap: true,
  },
  right: {
    views: ['inspector', 'materials'],
    size: 280,
    minSize: 210,
    snap: true,
  },
};
```

---

### Recipe 3: 6-Zone 풀 IDE 워크벤치
좌측 상/하단(`left`, `leftBottom`), 중앙 에디터(`center`), 하단 터미널(`bottom`), 우측 상/하단(`right`, `rightBottom`)을 모두 갖춘 표준 IDE 레이아웃입니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const FULL_IDE_LAYOUT: RedDokiaLayoutSchema = {
  left: ['explorer', 'git'],
  leftBottom: ['outline'],
  center: ['app-tsx', 'readme-md'],
  right: ['ai-assistant', 'inspector'],
  rightBottom: ['history'],
  bottom: ['terminal', 'problems', 'output'],
};
```

---

### Recipe 4: 2×2 4분할 대시보드 그리드 (`<RedDokiaGrid />` + 정중앙 십자 리사이즈)
`center`를 생략하고 `{ left, leftBottom, right, rightBottom }`만 선언하면 2×2 4분할 그리드가 즉시 완성됩니다. 정중앙 십자(+) 교차점을 드래그하면 **4개 패널의 크기가 동시에 조절**됩니다.

```ts
// layoutSchema.ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const DASHBOARD_2X2_LAYOUT: RedDokiaLayoutSchema = {
  left: ['cpu-metrics'],
  leftBottom: ['network-io'],
  right: ['memory-metrics'],
  rightBottom: ['live-logs'],
};
```

---

## 3. 영역(Zone) & 그룹 옵션 요약표

| 속성 | 적용 대상 | 설명 |
| :--- | :--- | :--- |
| `views` | Zone 객체 | 해당 영역에 배치할 뷰 ID 배열 (예: `views: ['explorer', 'git']`) |
| `activeView` | Zone 객체 | 초기 활성 탭으로 선택할 뷰 ID (생략 시 첫 번째 탭 활성) |
| `size` (또는 `weight`) | Zone / Split | 초기 픽셀 폭·높이 또는 형제 간 상대 비율 (예: `240`, `500`) |
| `fixed: true` | Zone / Split | 브라우저 창 리사이즈 시 픽셀 크기를 고정하고 `center` 영역이 신축을 흡수 |
| `minSize` / `maxSize` | Zone / Split | 분할 축 기준 최소/최대 허용 크기 (`px`) |
| `snap: true` | Zone / Split | 분할선을 최소 크기 너머로 밀었을 때 `0px`로 즉시 접힘 |
| `collapsed: true` | Zone / Split | 초기 마운트 시 접힌(Collapsed) 상태로 시작 |
| `showHeader: false` | Zone 객체 | 36px 탭 헤더 바를 숨기고 컨텐츠만 100% 높이로 렌더링 (<a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |
| `locked: true` | Zone 객체 | 탭 닫기·드래그 이탈·외부 탭 드롭 병합을 잠금 (<a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">**#step08 ↗**</a>) |

> [!TIP]
> 컨트롤러 API(`openView`, `splitGroup`, `swapGroups`, `setGroupOptions`, `floatGroup`, `popoutGroup`, `equalizeSplit` 등)를 호출할 때도 그룹 ID를 별도로 외울 필요 없이 `'left'`, `'leftBottom'`, `'center'`, `'right'`, `'rightBottom'`, `'bottom'`, `'root'` 영역 이름을 그대로 전달하면 됩니다.

---

## 4. 좁은 화면 반응형 자동 접힘 (`responsiveCollapse`)

노트북이나 태블릿처럼 컨테이너 폭이 좁아졌을 때 `right` → `left` → `bottom` 순서로 자동 접히고, 화면이 다시 넓어지면 원래 상태로 자동 복원됩니다.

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

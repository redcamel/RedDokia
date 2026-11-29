# 레이아웃 & 크기 제약

::: tip 라이브 예제
- <a href="../../../examples/?step=multi-tab-groups" target="_self">STEP 02 · 멀티 탭 그룹</a>
- <a href="../../../examples/?step=row-and-col-splits" target="_self">STEP 03 · 중첩 분할</a>
- <a href="../../../examples/?step=size-constraints" target="_self">STEP 04 · 크기 제약</a>
- <a href="../../../examples/?step=empty-contents" target="_self">STEP 05 · 빈 본문 화면</a>
- <a href="../../../examples/?step=locked-and-headerless" target="_self">STEP 06 · 그룹 잠금 &amp; 헤더 숨김</a>
:::

## 1. 선언형 Zone 레이아웃 스키마 (`RedDokiaZoneLayoutSchema`)

`RedDokiaZoneLayoutSchema`로 중앙 본문(`contents`), 6개의 외곽 에지바 슬롯(`leftTopEdgeBar`, `leftBottomEdgeBar`, `rightTopEdgeBar`, `rightBottomEdgeBar`, `bottomLeftEdgeBar`, `bottomRightEdgeBar`), 상단바(`topBar`), 하단 상태바(`statusBar`)를 선언합니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: { logoText: 'RD', title: 'Studio' },
  statusBar: true,
  leftTopEdgeBar: {
    children: ['explorer'],
    size: 260,
    minSize: 180,
    maxSize: 420,
    snap: true,
  },
  contents: ['editor-1', 'editor-2'],
  bottomLeftEdgeBar: {
    children: ['console'],
    size: 160,
    minSize: 100,
  },
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 280,
    collapsed: true,
  },
};
```

### 3단계 축약 선언 패턴 (Shorthand Levels)

`contents`와 분할 노드의 `children`에는 복잡도에 따라 3가지 형태를 자유롭게 조합할 수 있습니다.

| 수준 | 문법 형태 | 예시 및 용도 |
| :--- | :--- | :--- |
| **1. 뷰 ID 배열 (`string[]`)** | `['view-a', 'view-b']` | 단일 탭 그룹을 가장 짧게 선언 (첫 번째 뷰가 기본 활성 탭) |
| **2. 그룹 옵션 객체 (`RedDokiaGroupSchema`)** | `{ children: ['a', 'b'], activeViewId: 'b', minSize: 200, locked: true }` | 초기 활성 탭, 크기 제약, 헤더 숨김(`showHeader: false`), 잠금(`locked`) 등을 지정 |
| **3. 분할 트리 (`RedDokiaSplitSchema`)** | `{ type: 'col', children: [['top'], ['bottom']] }` | `'row'`(좌우, 기본값) 또는 `'col'`(상하) 방향으로 다중 중첩 분할 |

::: tip `RedDokiaViewSchema` 편의 기능
- **`title` 자동 포맷**: `views`에서 `title`을 생략하면 `id`(`'scene-inspector'`)를 `'Scene Inspector'`로 자동 변환합니다.
- **유연한 `icon` 지정**: 내장 `RedDokiaIcons.*` 상수 외에도 이미지/SVG 경로(`'/favicon.svg'`, `'./logo.png'`, `data:image/...`), 인라인 `<svg>` 문자열, 프레임워크 아이콘 컴포넌트를 그대로 전달할 수 있습니다.
:::

## 2. 크기 제약 (Flat Schema Constraints)

그룹(`RedDokiaGroupSchema`), 분할(`RedDokiaSplitSchema`), 에지바(`RedDokiaEdgeBarSchema`), 또는 개별 뷰(`RedDokiaViewSchema`)에 아래 제약 속성을 **최상위 프로퍼티로 직접 선언**합니다(컴파일 시 엔진이 런타임 노드의 `RedDokiaNodeConstraints`로 정규화합니다).

| 속성 | 타입 | 설명 |
| :--- | :--- | :--- |
| `size` | `number` | 형제 노드 간 상대적 비율 가중치 (고정 그룹이나 에지바 슬롯에서는 픽셀 크기) |
| `minSize` / `maxSize` | `number` | 부모 분할 축 방향의 최소/최대 픽셀 크기 |
| `minWidth` / `maxWidth` | `number` | 가로 축 전용 최소/최대 픽셀 크기 |
| `minHeight` / `maxHeight` | `number` | 세로 축 전용 최소/최대 픽셀 크기 |
| `fixed` | `boolean` | `true` 시 새시 드래그를 차단하고 창 리사이즈 시에도 고정 픽셀 폭 유지 |
| `snap` | `boolean` | 최소 크기의 절반 이하로 당기면 자동으로 접힘(Collapse) 처리 |

::: tip 새시 더블클릭 균등화
분할 경계선(Sash)을 더블클릭하면 인접한 두 패널이 즉시 `50:50`으로 균등 정렬됩니다.
:::

## 3. 그룹 보호 옵션 (`emptyContents` · `showHeader` · `locked`)

- **`emptyContents`**: `contents`의 모든 탭이 닫혀도 본문 영역을 제거하지 않고 커스텀 시작(Welcome) 화면을 표시합니다.
- **`showHeader: false`**: 탭 헤더 바를 숨겨 크롬리스 뷰포트를 구성합니다 (`controller.setGroupOptions(groupId, { showHeader })`로 런타임 전환 가능).
- **`locked: true`**: 외부 탭 드롭·분할 및 탭 닫기를 차단해 고정 프리뷰 영역을 보호합니다 (`controller.toggleLockGroup(groupId)`로 런타임 토글 가능).

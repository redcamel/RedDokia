# 레이아웃 & 크기 제약

> 라이브 예제: <a href="../../../examples/#multi-tab-groups" target="_self">STEP 02 · 멀티 탭 그룹</a> · <a href="../../../examples/#row-and-col-splits" target="_self">STEP 03 · 중첩 분할</a> · <a href="../../../examples/#size-constraints" target="_self">STEP 04 · 크기 제약</a> · <a href="../../../examples/#empty-contents" target="_self">STEP 05 · 빈 본문 화면</a> · <a href="../../../examples/#locked-and-headerless" target="_self">STEP 06 · 그룹 잠금 &amp; 헤더 숨김</a>

---

## 1. 선언형 Zone 레이아웃 스키마

`RedDokiaZoneLayoutSchema`를 사용하면 IDE 스타일의 **좌(`left`) · 중앙(`contents`) · 우(`right`) · 하단(`bottom`) · 상단바(`topBar`) · 상태바(`statusBar`)** 구조를 직관적으로 선언할 수 있습니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: { logoText: 'RD', title: 'Studio' },
  statusBar: {},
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
    size: 150,
    minSize: 100,
  },
  rightTopEdgeBar: {
    children: ['inspector'],
    size: 280,
  },
};
```

---

## 2. 크기 제약 (`RedDokiaNodeConstraints`)

분할 노드와 그룹 노드에 `constraints`를 지정하면 120fps TypedArray 지오메트리 솔버가 리사이즈·뷰포트 축소 시에도 제약을 엄격히 보장합니다.

| 속성 | 타입 | 설명 |
| :--- | :--- | :--- |
| `minSize` / `maxSize` | `number` | 부모 분할 축 방향의 최소/최대 픽셀 크기 |
| `minWidth` / `maxWidth` | `number` | 가로 축 전용 최소/최대 픽셀 크기 |
| `minHeight` / `maxHeight` | `number` | 세로 축 전용 최소/최대 픽셀 크기 |
| `fixed` | `boolean` | `true` 시 새시 드래그를 차단하고 고정 픽셀 폭 유지 |
| `snap` | `boolean` | 최소 크기 이하로 당기면 자동으로 접히고(Collapse), EdgeBar로 이동 |

::: tip 새시 더블클릭 균등화
분할 경계선(Sash)을 더블클릭하면 인접한 두 패널이 즉시 `50:50`으로 균등 정렬됩니다.
:::

---

## 3. 그룹 보호 옵션 (`renderEmptyContents` · `showHeader` · `locked`)

- **`renderEmptyContents`**: `contents` 영역의 모든 탭이 닫혀도 그룹이 사라지지 않고 커스텀 시작 화면(Watermark)을 표시합니다.
- **`showHeader: false`**: 탭 헤더 바를 숨겨 크롬리스(Chromeless) 뷰포트/프리뷰 영역을 구성합니다.
- **`locked: true`**: 외부 탭 드롭 병합·분할 및 탭 닫기를 차단하여 핵심 캔버스/키오스크 영역을 보호합니다.

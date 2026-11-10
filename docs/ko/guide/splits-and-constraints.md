# 분할 그리드 & 크기 제약

`defaultLayout`에 전달하는 `RedDokiaLayoutSchema`를 사용해 가로·세로 중첩 분할, 크기 제한, 고정 폭 사이드바, 중앙 작업 영역을 설정하는 방법을 설명합니다.

---

## 가로(`row`) · 세로(`col`) 분할

분할 컨테이너는 `type: 'row'`(좌에서 우로 배치)와 `type: 'col'`(위에서 아래로 배치)을 중첩해 구성합니다. 각 자식 노드의 `size`(또는 별칭 `weight`)는 형제 노드 간의 상대 비율 가중치로 동작합니다.

```ts
import type { RedDokiaLayoutSchema } from 'reddokia';

export const defaultLayout: RedDokiaLayoutSchema = {
  id: 'root',
  type: 'row',
  children: [
    { id: 'left', size: 25, views: ['explorer'] },
    {
      id: 'right-col',
      type: 'col',
      size: 75,
      children: [
        { id: 'editor-group', centerStage: true, size: 70, views: ['editor'] },
        { id: 'terminal-group', size: 30, views: ['terminal'] }
      ]
    }
  ]
};
```

- **분할선(Sash) 균등 배분**: 분할선을 더블클릭하거나 `controller.equalizeSplit(splitId)`를 호출하면 인접 자식 노드들이 동일한 비율로 정렬됩니다.
- **2D 교차 코너(`+`) 동시 리사이즈**: 가로 분할선과 세로 분할선이 직교하는 지점에는 2D 코너 핸들이 자동으로 생성되어 대각선 드래그 한 번으로 네 영역의 크기를 함께 조절할 수 있습니다.

---

## 최소·최대 크기 및 고정·스냅 제약

분할 노드(`RedDokiaSplitSchema`), 그룹(`RedDokiaGroupSchema`), 개별 뷰(`RedDokiaViewSpec`) 모두에 픽셀 단위 제약을 지정할 수 있습니다.

| 속성 | 타입 | 동작 설명 |
| :--- | :--- | :--- |
| `minWidth` / `maxWidth` | `number` | 분할 방향과 무관하게 적용되는 최소·최대 가로 너비 (`px`) |
| `minHeight` / `maxHeight` | `number` | 분할 방향과 무관하게 적용되는 최소·최대 세로 높이 (`px`) |
| `minSize` / `maxSize` | `number` | 부모 분할 축 방향(`row`면 폭, `col`이면 높이) 기준 최소·최대 크기 (`px`) |
| `fixed` | `boolean` | `true` 지정 시 브라우저 창 크기가 변해도 현재 픽셀 크기를 유지하며 분할선 드래그를 잠금 |
| `snap` | `boolean` | `true` 지정 시 최소 크기 절반 이하로 분할선을 밀면 패널이 접힘(`collapsed`) 상태로 전환 |

```ts
{
  id: 'tool-sidebar',
  size: 240,
  minWidth: 180,
  maxWidth: 420,
  fixed: true, // 창 리사이즈 시 240px 폭 유지
  snap: true,
  views: ['outline']
}
```

---

## 중앙 작업 영역 유지 (`centerStage`)

일반 탭 그룹은 마지막 탭을 닫으면 빈 영역이 남지 않도록 트리에서 자동 정리됩니다. 반면 코드 에디터나 메인 3D 캔버스 영역처럼 **탭이 모두 닫혀도 자리가 유지되어야 하는 중심 그룹**에는 `centerStage: true`를 지정하세요.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={{
    type: 'row',
    children: [
      { views: ['sidebar-a', 'sidebar-b'], size: 260 }, // 탭을 모두 닫으면 자동 제거됨
      { centerStage: true, views: ['doc-1'], size: 740 } // 탭을 모두 닫아도 영역 유지
    ]
  }}
  renderEmptyCenter={({ controller }) => (
    <div style={{ padding: 24 }}>
      <p>열려 있는 문서가 없습니다.</p>
      <button onClick={() => controller.openView('doc-1')}>
        새 문서 열기
      </button>
    </div>
  )}
/>
```

---

## 헤더 숨김(`showHeader`)과 그룹 잠금(`locked`)

특정 패널을 탭 바 없는 순수 뷰포트로 쓰거나, 사용자가 구성을 바꾸지 못하도록 고정할 수 있습니다.

- **`showHeader: false`**: 상단 탭 바를 숨기고 콘텐츠가 그룹 전체 높이를 채웁니다. 툴바나 풀 블리드 캔버스 위젯에 적합합니다.
- **`locked: true`**: 외부에서 탭을 드롭해 병합하거나 내부 탭을 닫고 분리하는 동작을 차단합니다.
- 런타임 중에는 `controller.setGroupOptions(groupId, { showHeader, locked })`로 두 옵션을 동적으로 변경할 수 있습니다.

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step03-nested-corner" target="_blank" rel="noopener">Step 03 · 2×2 그리드 & 2D 코너 리사이즈 ↗</a>
  - <a href="../../../examples/#step04-constraints-fixed" target="_blank" rel="noopener">Step 04 · 크기 제약 · 고정 폭 · 스냅 접기 ↗</a>
  - <a href="../../../examples/#step05-center-stage" target="_blank" rel="noopener">Step 05 · 중앙 작업 영역 & 빈 화면 커스터마이징 ↗</a>
  - <a href="../../../examples/#step08-headerless-locked" target="_blank" rel="noopener">Step 08 · 헤더 숨김 & 잠금 그룹 ↗</a>
- **API 명세**: [`RedDokiaGroupSchema`](../api/interfaces/RedDokiaGroupSchema) · [`RedDokiaSplitSchema`](../api/interfaces/RedDokiaSplitSchema)

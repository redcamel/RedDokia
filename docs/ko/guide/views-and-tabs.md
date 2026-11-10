# 패널 뷰 & 탭 제어

개별 패널 컴포넌트를 등록하고 프리뷰 탭, 고정 탭, 미저장 표시, 닫기 확인 모달, 런타임 동적 탭을 다루는 방법을 설명합니다.

---

## 뷰 등록과 렌더 Props

각 뷰는 `RedDokiaViewSchema` 객체로 정의하며, `component`(권장) 또는 `render` 콜백을 통해 화면을 렌더링합니다. 렌더링되는 모든 패널 컴포넌트에는 현재 픽셀 크기(`width`, `height`), 활성 여부(`isActive`), 사용자 정의 데이터(`params`), 그리고 `controller`가 전달됩니다.

```tsx
import type React from 'react';
import type { RedDokiaViewRenderProps, RedDokiaViewSchema } from 'reddokia';

interface ShaderParams {
  entryPoint: string;
}

const ShaderEditor: React.FC<RedDokiaViewRenderProps<ShaderParams>> = ({
  viewId,
  params,
  width,
  height,
  isActive,
  controller
}) => (
  <div style={{ padding: 16 }}>
    <div>엔트리: {params?.entryPoint} ({Math.round(width)}×{Math.round(height)})</div>
    <button onClick={() => controller.setViewDirty(viewId, true)}>
      미저장 표시 켜기
    </button>
  </div>
);

export const views: RedDokiaViewSchema<ShaderParams>[] = [
  {
    id: 'pbr-shader',
    title: 'PBR.wgsl',
    icon: 'Code2',
    params: { entryPoint: 'fs_main' },
    component: ShaderEditor
  }
];
```

### 지연 마운트(기본) vs 즉시 마운트(`eagerMount`)
- 기본적으로 뷰는 **해당 탭이 처음 화면에 활성화될 때** 마운트되며, 한 번 마운트된 뒤에는 다른 탭으로 전환하거나 창을 옮겨도 언마운트되지 않습니다.
- 백그라운드 탭에 있더라도 초기 렌더링 시점부터 바로 마운트되어야 하는 뷰(예: 소켓 수신 로그 패널)에는 `eagerMount: true`를 추가하세요.

---

## 탭 상태 옵션 (프리뷰 · 고정 · 미저장 · 이름 변경)

뷰 정의 시 초기값으로 지정하거나, 런타임에 컨트롤러 메서드로 상태를 변경할 수 있습니다.

| 기능 | 뷰 스키마 속성 | 런타임 제어 메서드 | 동작 설명 |
| :--- | :--- | :--- | :--- |
| **프리뷰 탭** | `preview: true` | `openView(id, { preview: true })`<br>`promotePreviewView(id)` | 파일 트리를 클릭하며 탐색할 때 기존 프리뷰 탭 자리를 재사용해 탭이 계속 쌓이지 않게 합니다. 탭을 더블클릭하면 일반 탭으로 고정됩니다. |
| **탭 고정** | `pinned: true` | `togglePinView(id)` | 그룹 좌측 선두에 탭을 고정하고 닫기 버튼 및 일괄 닫기 대상에서 제외합니다. |
| **미저장 점 (`●`)** | `dirty: true` | `setViewDirty(id, boolean)` | 탭 제목 옆에 미저장 상태 점을 표시하고 `closeSavedViews` 실행 시 탭을 보호합니다. |
| **카운트 배지** | `badge: 3` | `updateView(id, { badge: '99+' })` | 탭과 사이드바 아이콘에 알림 수나 짧은 상태 텍스트를 표시합니다. |
| **인라인 이름 변경** | `renamable: true` | `renameView(id, newTitle)` | 탭 선택 후 `F2` 키, 탭 더블클릭, 우클릭 메뉴로 제목을 편집하며 변경 시 `onRenameView` 콜백을 호출합니다. |
| **닫기 비활성화** | `closable: false` | `updateView(id, { closable: false })` | 탭의 `×` 닫기 버튼과 `Delete` 키 닫기를 비활성화합니다. |

---

## 탭 닫기 확인 가드 (`onBeforeCloseView`)

저장하지 않은 문서를 닫으려 할 때 사용자에게 확인 모달을 띄우려면 `onBeforeCloseView`에서 `boolean` 또는 `Promise<boolean>`을 반환하세요. `false`를 반환하면 탭 닫기가 취소됩니다.

```tsx
<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  onBeforeCloseView={async (viewId, spec) => {
    if (!spec?.dirty) return true;
    return window.confirm(`'${spec.title}'의 변경 사항을 저장하지 않고 닫을까요?`);
  }}
/>
```

---

## 런타임 동적 탭 생성

사전에 개수를 알 수 없는 파일 탭이나 노드 인스펙터를 열 때는 **템플릿 뷰(`templateId`)** 방식을 사용하면 간편합니다. 공통 컴포넌트를 가진 템플릿 뷰 하나를 등록해 두고, 새 ID와 `params`만 바꿔 여러 인스턴스를 열 수 있습니다.

```ts
// 'shader-template' 뷰의 컴포넌트를 재사용하여 새로운 탭 인스턴스 생성
controller.openView(`shader-${fileId}`, {
  templateId: 'shader-template',
  title: `${fileName}.wgsl`,
  targetGroupId: 'editor-stage',
  preview: true,
  params: { fileId, sourceCode }
});
```

아예 새로운 컴포넌트 정의를 런타임에 직접 추가하려면 `controller.registerView(newSpec, { open: true })`를 사용하세요.

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step12-preview-tab" target="_blank" rel="noopener">Step 12 · 프리뷰 탭 교체 및 고정 전환 ↗</a>
  - <a href="../../../examples/#step16-close-guard" target="_blank" rel="noopener">Step 16 · 비동기 탭 닫기 가드 모달 ↗</a>
  - <a href="../../../examples/#step21-dynamic-views" target="_blank" rel="noopener">Step 21 · 런타임 동적 탭 생성 (`templateId` & `params`) ↗</a>
- **API 명세**: [`RedDokiaViewSpec`](../api/interfaces/RedDokiaViewSpec) · [`RedDokiaOpenViewOptions`](../api/interfaces/RedDokiaOpenViewOptions) · [`RedDokiaViewRenderProps`](../api/interfaces/RedDokiaViewRenderProps)

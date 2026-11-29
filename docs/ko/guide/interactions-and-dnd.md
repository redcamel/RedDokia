# 탭 제어 · 닫기 가드 · 외부 DnD

::: tip 라이브 예제
- <a href="../../../examples/?step=tab-states-and-bulk-close" target="_self">STEP 12 · 탭 상태 &amp; 일괄 닫기</a>
- <a href="../../../examples/?step=close-guard" target="_self">STEP 13 · 비동기 닫기 가드</a>
- <a href="../../../examples/?step=native-file-drop" target="_self">STEP 19 · OS 로컬 파일 드롭 &amp; 미리보기 (onExternalNativeDrop)</a>
- <a href="../../../examples/?step=external-drag-and-drop" target="_self">STEP 20 · 외부 위젯 팔레트 드래그 (startExternalDrag)</a>
:::

## 1. 탭 상태 & 일괄 닫기

`controller.updateView(viewId, patch)`로 탭의 실시간 메타데이터를 제어합니다.

- **`pinned: true`**: 탭을 좌측 고정 영역에 배치하고 일괄 닫기로부터 보호 (`controller.togglePinView(id)`)
- **`dirty: true`**: 미저장 도트(`●`) 표시
- **`badge: '3'`**: 실시간 카운터/상태 배지 표시
- **일괄 닫기 4종**: `closeOtherViews()`, `closeViewsToRight()`, `closeSavedViews()`, `closeAllViews()`

## 2. 비동기 탭 닫기 보호 (`onBeforeCloseView` · `viewSchema.onBeforeClose`)

글로벌 `onBeforeCloseView`로 전체 탭 닫기를 보호하거나, 특정 뷰 스키마에 `onBeforeClose`를 선언해 개별 가드로 오버라이드할 수 있습니다 (`false` 또는 `Promise<false>` 반환 시 취소).

```ts
// 글로벌 기본 가드
onBeforeCloseView: async (viewId, viewSchema) => {
  if (!viewSchema?.dirty) return true;
  return await openConfirmModal(`"${viewSchema.title}"의 변경 사항을 버릴까요?`);
};

// 특정 뷰 스키마 개별 오버라이드 (글로벌 가드보다 우선 실행)
const views = [
  {
    id: 'view-guard',
    onBeforeClose: (_id, view) => window.confirm(`"${view?.title}" 탭을 닫을까요?`),
    component: EditorPanel,
  },
];
```

## 3. 외부 DOM → 그리드 5방향 드래그 (`controller.startExternalDrag`)

그리드 외부 DOM 요소의 `pointerdown`에서 5방향 도킹 드래그를 시작합니다. 드롭 확정 시에만 뷰가 생성되므로 `Escape` 취소 시 잔여 상태가 남지 않습니다.

```ts
chip.addEventListener('pointerdown', (e) => {
  controller.startExternalDrag(e, {
    viewId: `widget-${Date.now()}`,
    templateId: 'widget-template',
    title: 'Telemetry Widget',
    params: { metric: 'fps' },
  });
});
```

## 4. OS 파일 탐색기 / HTML5 Native 드롭 (`onExternalNativeDrop`)

OS 파일 탐색기 파일이나 HTML5 `draggable="true"` 요소를 그리드에 드롭하면 5방향 프리뷰와 함께 뷰를 자동 도킹합니다.

```tsx
<RedDokia
  views={views}
  layout={layout}
  onExternalNativeDrop={({ files }) =>
    files.map((file, idx) => ({
      viewId: `file-${Date.now()}-${idx}`,
      templateId: 'editor-template',
      title: file.name,
      params: { file },
    }))
  }
/>
```

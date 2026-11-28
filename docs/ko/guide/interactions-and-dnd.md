# 탭 제어 · 닫기 가드 · 외부 DnD

::: tip 라이브 예제
- <a href="../../../examples/#tab-states-and-bulk-close" target="_self">STEP 12 · 탭 상태 &amp; 일괄 닫기</a>
- <a href="../../../examples/#close-guard" target="_self">STEP 13 · 비동기 닫기 가드</a>
- <a href="../../../examples/#external-drag-and-drop" target="_self">STEP 18 · 외부 위젯 팔레트 드래그 (startExternalDrag)</a>
- <a href="../../../examples/#native-file-drop" target="_self">STEP 19 · OS 파일 &amp; HTML5 네이티브 드롭 (onExternalNativeDrop)</a>
:::

---

## 1. 탭 상태 & 일괄 닫기

`controller.updateView(viewId, patch)`로 탭의 실시간 메타데이터를 제어합니다.

- **`pinned: true`**: 탭을 좌측 고정 영역에 배치하고 일괄 닫기로부터 보호 (`controller.togglePinView(id)`)
- **`dirty: true`**: 미저장 도트(`●`) 표시
- **`badge: '3'`**: 실시간 카운터/상태 배지 표시
- **일괄 닫기 4종**: `closeOtherViews()`, `closeViewsToRight()`, `closeSavedViews()`, `closeAllViews()`

---

## 2. 비동기 탭 닫기 보호 (`onBeforeCloseView`)

미저장 문서(`dirty: true`)를 닫을 때 Promise 기반 커스텀 모달로 닫기를 가로채고 승인/취소할 수 있습니다.

```ts
onBeforeCloseView: async (viewId, viewSchema) => {
  if (!viewSchema?.dirty) return true;
  return await openConfirmModal(`"${viewSchema.title}"의 변경 사항을 버릴까요?`);
}
```

---

## 3. 외부 DOM → 그리드 5방향 드래그 (`controller.startExternalDrag`)

위젯 팔레트, 파일 탐색기, 툴바 버튼 등 **그리드 바깥의 호스트 DOM 요소**에서 `pointerdown`으로 RedDokia 네이티브 5방향 도킹 세션을 직접 시작합니다. 드롭이 확정될 때만 뷰를 생성하므로 취소(`ESC`) 시 가비지가 남지 않습니다.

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

---

## 4. OS 파일 탐색기 / HTML5 Native 드롭 (`onExternalNativeDrop`)

Windows 탐색기 · macOS Finder에서 로컬 파일을 끌어오거나 HTML5 `draggable="true"` 요소를 그리드에 드롭할 때, RedDokia가 5방향 도킹 프리뷰를 표시하고 드롭된 위치에 뷰를 자동 도킹합니다.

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

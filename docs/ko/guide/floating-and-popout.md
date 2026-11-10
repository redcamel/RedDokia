# 플로팅 & 멀티 모니터 팝아웃

패널을 그리드 위로 자유롭게 띄우는 플로팅 윈도우와, 별도의 OS 브라우저 창으로 분리해 다중 모니터에 배치하는 팝아웃 윈도우 사용법을 설명합니다.

---

## 플로팅 윈도우 (`floatView` · `floatGroup`)

단일 탭 또는 그룹 전체를 워크벤치 컨테이너 위에 떠 있는 독립 창으로 분리할 수 있습니다. 분리된 플로팅 창은 8방향 테두리 리사이즈, 타이틀 바 접기(Roll-up), 전체 최대화, 그리드 재도킹을 지원합니다.

- **마우스 제스처**: 탭을 드래그하는 동안 `Alt` 키를 누른 채 놓거나(도킹 스냅 우회), 탭 우클릭 메뉴에서 **플로팅 창으로 분리**를 선택합니다.
- **프로그래밍 제어**: `controller.floatView` 또는 `controller.floatGroup`을 호출합니다.

```ts
// 단일 뷰를 지정한 위치·크기의 플로팅 창으로 분리
controller.floatView('viewport-3d', {
  left: 120,
  top: 80,
  width: 560,
  height: 380
});

// 그룹 내 모든 탭을 하나의 다중 탭 플로팅 창으로 분리
controller.floatGroup('inspector-group', { width: 420, height: 500 });

// 플로팅 창을 다시 메인 그리드로 복귀
const floating = controller.getLayoutState().floatingGroups?.[0];
if (floating) {
  controller.redockFloatingGroup(floating.id);
}
```

---

## 멀티 모니터 브라우저 팝아웃 (`popoutView` · `popoutGroup`)

플로팅 창은 현재 브라우저 탭 내부에서만 이동할 수 있는 반면, **팝아웃(Popout)**은 네이티브 `window.open` 창을 열어 패널을 보조 모니터로 완전히 옮길 수 있게 해줍니다.

- 메인 창의 테마(`dark` / `light`), 스코프 스타일시트, 탭 메타데이터(`dirty`, `badge`, `pinned`)가 팝아웃 창에도 실시간 동기화됩니다.
- 포털 호스트 DOM 노드를 새 창의 `document`로 이동시키는 방식으로 동작하므로, 팝아웃 분리 및 본체 복귀 시에도 React 컴포넌트는 언마운트되지 않습니다.

::: warning 브라우저 팝업 차단 정책 주의
브라우저는 비동기 타이머(`setTimeout`)나 네트워크 응답 직후에 호출된 `window.open`을 차단합니다. `popoutView`와 `popoutGroup`은 반드시 버튼 `onClick` 등 **직접적인 사용자 입력 이벤트 핸들러 내부에서 동기적으로 호출**하세요.
:::

```tsx
<button
  onClick={() =>
    controller.popoutView('shader-preview', { width: 720, height: 520 })
  }
>
  외부 모니터 창으로 열기
</button>
```

### 팝아웃 탭 복귀 제어 (`dockBackPopoutView`)
- 사용자가 팝아웃 브라우저 창 자체를 닫으면 내부의 모든 탭이 자동으로 메인 워크벤치로 복귀합니다.
- 코드로 복귀시킬 때는 `controller.dockBackPopoutView(viewId, preferredGroupId, singleTabOnly)`를 호출합니다. 다중 탭 팝아웃 창에서 특정 탭 하나만 본체로 되돌리려면 세 번째 인자 `singleTabOnly`에 `true`를 전달하세요.

::: tip 외부 라이브러리 캔버스(`window` 참조) 사용 시 참고
팝아웃 창으로 이동한 뷰의 DOM 요소는 자식 창의 `ownerDocument.defaultView`에 속하게 됩니다. 뷰 내부에서 전역 `window` 대신 컨테이너 ref의 `el.ownerDocument.defaultView`를 참조하면 메인 창과 팝아웃 창 양쪽에서 포인터·리사이즈 이벤트가 일관되게 동작합니다.
:::

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step22-zero-unmount" target="_blank" rel="noopener">Step 22 · 마운트 유지(Zero-Unmount) 검증 ↗</a>
  - <a href="../../../examples/#step23-floating-windows" target="_blank" rel="noopener">Step 23 · 플로팅 윈도우 & Roll-up 접기 ↗</a>
  - <a href="../../../examples/#step24-popout-portal" target="_blank" rel="noopener">Step 24 · 멀티 모니터 브라우저 팝아웃 ↗</a>
- **API 명세**: [`RedDokiaFloatingGroup`](../api/interfaces/RedDokiaFloatingGroup) · [`RedDokiaPopoutWindow`](../api/interfaces/RedDokiaPopoutWindow)

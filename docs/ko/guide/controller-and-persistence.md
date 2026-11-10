# 컨트롤러 · 저장 · 리사이즈

외부 툴바나 단축키에서 `RedDokiaController`로 레이아웃을 제어하고, 사용자 배치를 `localStorage`나 서버에 저장하며, 3D 캔버스 해상도를 동기화하는 방법을 설명합니다.

---

## 명령형 컨트롤러 (`RedDokiaController`)

컴포넌트의 `ref`, `onReady` 콜백, 또는 각 패널 뷰에 전달되는 `controller` prop을 통해 언제든 레이아웃을 코드로 조작할 수 있습니다.

```tsx
import { useRef } from 'react';
import { RedDokiaWorkbench, type RedDokiaController } from 'reddokia';

export function App() {
  const ctrlRef = useRef<RedDokiaController | null>(null);

  return (
    <RedDokiaWorkbench
      ref={ctrlRef}
      onReady={ctrl => console.log('현재 활성 테마:', ctrl.getLayoutState().themeId)}
      views={views}
      defaultLayout={defaultLayout}
    />
  );
}
```

### 역할별 주요 메서드 요약

| 분류 | 주요 메서드 |
| :--- | :--- |
| **뷰 열기 · 갱신 · 닫기** | `openView`, `registerView`, `activateView`, `updateView`, `setViewDirty`, `togglePinView`, `renameView`, `promotePreviewView`, `closeView`, `closeSavedViews`, `closeOtherViews`, `closeViewsToRight`, `closeAllViews` |
| **분할 · 도킹 · 포커스** | `splitGroup`, `dockViewToGroup`, `dockViewToRootEdge`, `dockViewToEdge`, `swapGroups`, `equalizeSplit`, `focusAdjacentGroup`, `moveActiveViewToAdjacentGroup`, `toggleMaximizeGroup`, `setGroupOptions` |
| **사이드 슬롯 · 드로어** | `toggleEdgeSlot`, `toggleEdgeSlotDrawer`, `isEdgeSlotDrawer`, `toggleLeftColumn`, `toggleRightColumn`, `toggleGroupCollapse` |
| **플로팅 · 팝아웃** | `floatView`, `floatGroup`, `redockFloatingGroup`, `toggleFloatingCollapse`, `toggleFloatingMaximize`, `popoutView`, `popoutGroup`, `dockBackPopoutView`, `getPopoutViewIds` |
| **상태 · 히스토리 · 설정** | `getLayoutState`, `exportLayoutJson`, `importLayoutJson`, `resetLayout`, `undoLayout`, `redoLayout`, `canUndoLayout`, `canRedoLayout`, `setTheme`, `setLocale`, `openCommandPalette` |

각 메서드의 전체 시그니처는 [`RedDokiaController` API 문서](../api/interfaces/RedDokiaController)에서 확인할 수 있습니다.

---

## 상태 영속화 (`storageKey` & JSON 스냅샷)

### 1) 자동 `localStorage` 저장 및 버전 관리
`storageKey`만 지정하면 분할 비율, 열린 탭, 드로어 설정, 플로팅 창 위치가 브라우저 `localStorage`에 자동 저장되고 새로고침 시 복원됩니다. 앱 업데이트로 기본 레이아웃 구조가 크게 바뀐 경우에는 `storageVersion` 값을 올려 이전 캐시를 안전하게 초기화하세요.

```tsx
<RedDokiaWorkbench
  storageKey="my-ide-layout"
  storageVersion="2026-v2" // 값이 바뀌면 이전 캐시 대신 새 defaultLayout 적용
  views={views}
  defaultLayout={defaultLayout}
/>
```

### 2) 데이터베이스 / 클라우드 프로필 동기화 (`exportLayoutJson`)
사용자별 레이아웃을 서버 DB에 저장할 때는 직렬화 API를 사용합니다. `importLayoutJson`은 유효한 스냅샷이 적용되면 `true`를 반환합니다.

```ts
// 현재 레이아웃 전체를 JSON 문자열로 추출
const json = controller.exportLayoutJson();
await saveUserWorkspaceProfile(json);

// 저장된 JSON 문자열로부터 복원
const ok = controller.importLayoutJson(savedJson);
```

---

## 실행 취소 및 다시 실행 (`Undo / Redo`)

분할, 도킹, 패널 접기, 플로팅 등 구조적 레이아웃 변경은 내부 30단계 히스토리 스택에 자동 기록됩니다. 사용자는 `Alt + Z` / `Alt + Shift + Z` 단축키로 되돌릴 수 있으며, 외부 버튼에서는 `undoLayout()`과 `redoLayout()`을 호출합니다.

---

## 고주사율 캔버스 리사이즈 연동 (`onViewResize`)

분할선(Sash)을 드래그하는 동안 `RedDokia`는 프레임 드랍을 막기 위해 React 컴포넌트 리렌더링을 생략하고 DOM 크기를 직접 갱신한 뒤 `onViewResize` 콜백을 호출합니다. WebGPU, Three.js, Monaco 에디터처럼 픽셀 크기 변화에 맞춰 버퍼를 갱신해야 하는 뷰는 `onViewResize`를 구독하세요.

```tsx
const canvasMap = new Map<string, HTMLCanvasElement>();

<RedDokiaWorkbench
  views={views}
  defaultLayout={defaultLayout}
  onViewResize={({ viewId, width, height }) => {
    const canvas = canvasMap.get(viewId);
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    // 여기서 렌더러 뷰포트 / 카메라 종횡비 갱신
  }}
/>
```

---

## 관련 자료

- **라이브 예제**:
  - <a href="../../../examples/#step20-external-controller" target="_blank" rel="noopener">Step 20 · 외부 호스트 툴바 제어 & Zen 최대화 ↗</a>
  - <a href="../../../examples/#step25-auto-persistence" target="_blank" rel="noopener">Step 25 · `storageKey` 자동 저장 & 버전 전환 ↗</a>
  - <a href="../../../examples/#step26-json-snapshot" target="_blank" rel="noopener">Step 26 · JSON 스냅샷 내보내기 & 복원 ↗</a>
  - <a href="../../../examples/#step27-time-machine" target="_blank" rel="noopener">Step 27 · 레이아웃 실행 취소 / 다시 실행 ↗</a>
  - <a href="../../../examples/#step30-resize-a11y" target="_blank" rel="noopener">Step 30 · 120fps `onViewResize` 스트림 연동 ↗</a>
- **API 명세**: [`RedDokiaController`](../api/interfaces/RedDokiaController) · [`RedDokiaResizeEvent`](../api/interfaces/RedDokiaResizeEvent) · [`RedDokiaSerializedSnapshot`](../api/interfaces/RedDokiaSerializedSnapshot)

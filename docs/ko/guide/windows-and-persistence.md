# 플로팅 · OS 팝아웃 · 영속성 (Persistence)

::: tip 라이브 예제
- <a href="../../../examples/?step=floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · OS 팝아웃 &amp; Keep-Alive</a>
- <a href="../../../examples/?step=persistence" target="_self">STEP 16 · 자동 저장 &amp; JSON 스냅샷</a>
- <a href="../../../examples/?step=redgpu-webgpu-studio" target="_self">SHOWCASE 03 · Simple 3D Studio - RedGPU</a>
- <a href="../../../examples/?step=threejs-3d-studio" target="_self">SHOWCASE 04 · Simple 3D Studio - Three.js</a>
:::

## 1. 플로팅 분리 창 (Floating Windows)

- 탭을 컨테이너 밖으로 드래그하거나 `Alt`+드래그로 플로팅 창으로 분리합니다 (`controller.floatView()` / `controller.floatGroup()`).
- 8방향 리사이즈, 클릭 z-order 정렬, 뷰포트 경계 클램핑, 원클릭 재도킹(`controller.redockFloatingGroup(floatingId)`)을 지원합니다.
- 분리된 뷰는 `RedDokiaViewRenderProps`로 `isFloating: true`를 받습니다.

### 플로팅 · 팝아웃 닫기(`×`) 및 자동 복귀 정책

| 뷰 유형 | 플로팅 창 닫기(`×`) 또는 OS 팝아웃 창 닫기 시 동작 |
| :--- | :--- |
| **일반 닫기 가능 탭 (`closable !== false`)** | 플로팅 창에서 `×`를 누르면 `onBeforeCloseView` 가드를 거쳐 탭을 닫습니다. (OS 팝아웃 창을 닫을 때는 데이터 보호를 위해 메인 그리드로 자동 재도킹됩니다.) |
| **닫기 방지 탭 (`closable: false`)** | 탭이 삭제되지 않고 원래 소속된 메인 그리드 도킹 그룹으로 안전하게 복귀(Re-dock)합니다. |
| **외곽 `EdgeBar` 출신 도구 패널** | `originEdgeSlot`을 기억하고 있다가 원래 소속된 `EdgeBar` 슬롯으로 정확히 복귀합니다. |

## 2. 멀티 모니터 OS 팝아웃 (`popoutView` · `popoutFavicon`)

단일 탭(`controller.popoutView(viewId)`) 또는 그룹(`controller.popoutGroup(groupId)`)을 OS 브라우저 창(`window.open`)으로 분리하며 상태를 유지합니다(`isPopout: true`). 코드로 즉시 회수할 때는 `controller.recallPopoutView(viewId)`를 호출합니다.

```text
[Main Window] ── popoutView() ──▶ [about:blank OS Window] (CSS · Theme · Favicon 자동 동기화)
      ▲                                     │
      └──── 창 닫힘(beforeunload) / recall ──┘ (원위치 그룹 또는 originEdgeSlot 자동 복귀)
```

### 팝아웃 창 파비콘 커스터마이징 (`popoutFavicon`)

파비콘은 아래 우선순위로 결정됩니다.

1. 명시적 `popoutFavicon` prop (URL 또는 `data:image/svg+xml` URI)
2. 호스트 문서 `<link rel*="icon">` 상속 (`MutationObserver` 실시간 동기화)
3. RedDokia 내장 기본 SVG 파비콘 폴백

```tsx
<RedDokia
  views={views}
  layout={layout}
  popoutFavicon="/brand-popout-icon.svg"
/>
```

::: info 팝업 차단 보호 · 자동 복귀 & 3D 카메라 입력 브릿지
브라우저가 `window.open`을 차단하면 안전하게 롤백되어 메인 창에 뷰가 유지되며, 팝아웃 OS 창을 닫으면 언마운트 없이 메인 워크벤치로 자동 복귀합니다. 또한 팝아웃 창에서 발생하는 포인터 해제(`mouseup`, `pointerup`, `touchend`) 및 키보드 이벤트를 호스트 `window`로 자동 포워딩하여 RedGPU `OrbitController`나 Three.js `OrbitControls` 같은 3D 카메라 컨트롤러가 별도 코드 없이 그대로 동작합니다.
:::

## 3. 영속성 (`storageKey` · JSON 스냅샷)

| 방식 | 적합한 용도 | API |
| :--- | :--- | :--- |
| **자동 저장 (`storageKey`)** | 새로고침·재방문 시 `localStorage`에서 내 작업 환경 자동 복원 (선택형 옵트인 — 생략 시 메모리 전용) | `<RedDokia storageKey="my-ide-v1" />` |
| **수동 스냅샷 (JSON)** | 서버 DB 또는 `.json` 프로젝트 파일에 레이아웃을 직접 저장·불러오기 (`storageKey` 유무와 무관) | `controller.exportLayoutJson()` / `controller.importLayoutJson(json)` |

```ts
// 현재 워크스페이스 배치(분할·탭·테마·EdgeBar 라벨·플로팅 창)를 JSON 스냅샷으로 직렬화
const snapshotJson = controller.exportLayoutJson();

// 저장해 둔 시점의 레이아웃으로 정확히 복원
controller.importLayoutJson(snapshotJson);

// 초기 layoutSchema 상태로 복구
controller.resetLayout();
```

# 플로팅 · OS 팝아웃 · 영속성 (Persistence)

::: tip 라이브 예제
- <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · OS 팝아웃 &amp; Keep-Alive</a>
- <a href="../../../examples/#persistence" target="_self">STEP 16 · 자동 저장 &amp; JSON 스냅샷</a>
:::

---

## 1. 플로팅 분리 창 (Floating Windows)

- 탭을 컨테이너 바깥으로 끌어내거나 `Alt`를 누른 채 드래그하면 Zero-Unmount 플로팅 창으로 즉시 분리됩니다 (`controller.floatView(viewId)` / `controller.floatGroup(groupId)`).
- 8방향 리사이즈, 클릭 시 최상단 z-order 정렬, 뷰포트 클램핑, 원클릭 그리드 재도킹을 기본 지원합니다.
- 분리된 뷰에는 `RedDokiaViewRenderProps`로 `isFloating: true`가 자동 전달됩니다.

---

## 2. 멀티 모니터 OS 팝아웃 (`popoutView` · `popoutFavicon`)

단일 탭(`controller.popoutView(viewId)`) 또는 그룹 전체(`controller.popoutGroup(groupId)`)를 실제 OS 브라우저 창(`window.open`)으로 분리하면서도 컴포넌트 상태를 100% 유지합니다 (`isPopout: true`).

### 팝아웃 창 파비콘 커스터마이징 (`popoutFavicon`)

팝아웃 창의 브라우저 탭 파비콘은 아래 3단계 우선순위로 자동 결정됩니다.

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

::: info 팝업 차단 보호 & 자동 복귀
브라우저가 `window.open`을 차단하면 안전하게 롤백되어 메인 창에 뷰가 유지되며, 팝아웃 OS 창을 닫으면 언마운트 없이 메인 워크벤치로 자동 복귀합니다.
:::

---

## 3. 영속성 (`storageKey` · JSON 스냅샷)

RedDokia는 앱 성격에 맞춰 선택할 수 있는 두 가지 영속화 방식을 제공합니다.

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

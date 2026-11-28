# 패널 작성 & Zero-Unmount Keep-Alive

> 라이브 예제: <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 09 · 플로팅 · OS 팝아웃 &amp; Keep-Alive</a> · <a href="../../../examples/#controller-and-dynamic-views" target="_self">STEP 17 · 동적 파라미터 탭(<code>params</code>)</a> · <a href="../../../examples/#view-resize-and-geometry" target="_self">STEP 19 · 뷰 리사이즈 &amp; 지오메트리</a>

---

## 1. Zero-Unmount 아키텍처

RedDokia는 각 뷰마다 영구적인 호스트 DOM 엘리먼트(`hostEl`)를 생성하고, 뷰가 **다른 그룹으로 드래그·분할되거나, 플로팅 창으로 떨어지거나, OS 팝아웃 브라우저 창으로 이동할 때도** DOM 노드를 파괴하지 않고 새 위치로 이동(Reparenting)합니다.

- **WebGPU / WebGL 캔버스**: 컨텍스트 유실(Context Lost) 없이 렌더링 지속
- **비디오 / 오디오 / 실시간 스트림**: 재생 위치·연결 유지
- **복잡한 입력 폼 / 에디터**: 커서·스크롤·로컬 상태 100% 보존

비활성 탭도 초기 로드 즉시 마운트해 백그라운드 루프를 유지하려면 `RedDokiaViewSchema`에 `eagerMount: true`를 설정하세요.

---

## 2. 뷰 컴포넌트 컨텍스트 (`RedDokiaViewRenderProps`)

모든 뷰 컴포넌트(React/Vue/Svelte 컴포넌트 또는 Vanilla `(container, ctx) => ...` 함수)는 동일한 `RedDokiaViewRenderProps`를 전달받습니다.

| 속성 | 설명 |
| :--- | :--- |
| `viewId` | 현재 뷰 인스턴스의 고유 ID |
| `viewSchema` | 런타임 패치가 병합된 최신 `RedDokiaViewSchema` |
| `params` | 동적 탭 생성 시 주입된 커스텀 파라미터 객체 |
| `width` / `height` | 현재 컨텐츠 영역의 실시간 픽셀 크기 |
| `active` / `visible` | 현재 화면에 활성 표시 중인지 여부 |
| `groupId` | 소속 그룹 ID (팝아웃 시 `'popout'`) |
| `controller` | 워크벤치 제어용 `RedDokiaController` |

---

## 3. 런타임 동적 파라미터 탭 (`templateId` + `params`)

하나의 뷰 템플릿을 등록해 두고 런타임에 서로 다른 파라미터로 무제한 인스턴스를 열 수 있습니다.

```ts
controller.openView('entity-boss-1', {
  templateId: 'entity-template',
  targetGroupId: 'contents',
  title: 'Boss Entity',
  params: { entityName: 'DragonBoss', hp: 950 },
});
```

---

## 4. 리사이즈 이벤트 (`onViewResize`)

WebGPU 캔버스나 차트 라이브러리의 뷰포트 크기를 정확히 맞추려면 `onViewResize` 콜백을 사용하세요.

```tsx
<RedDokia
  views={views}
  layout={layout}
  onViewResize={(events) => {
    const evt = events['live-canvas'];
    if (!evt) return;
    // evt.width, evt.height, evt.element로 캔버스/차트 리사이즈 동기화
  }}
/>
```

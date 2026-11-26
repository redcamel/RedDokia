# 플로팅 · OS 팝아웃 · 영속성

> 라이브 예제: <a href="../../../examples/#floating-and-state-keepalive" target="_self">STEP 14 · 플로팅 &amp; Keep-Alive</a> · <a href="../../../examples/#popout-window" target="_self">STEP 15 · OS 팝아웃 창</a> · <a href="../../../examples/#persistence" target="_self">STEP 17 · 영속성 &amp; JSON 스냅샷</a>

---

## 1. 앱 내부 플로팅 창 (Tear-Off Floating Windows)

- **분리 방법**: `Alt + 탭 드래그`, 탭 우클릭 → `Float`, 또는 `controller.floatView(viewId)` / `controller.floatGroup(groupId)`
- **특징**: 8방향 리사이즈, 멀티 탭 병합, Zero-Unmount 상태 보존
- **좁은 뷰포트 자동 클램핑**: 브라우저 창이나 호스트 컨테이너가 모바일/태블릿 폭으로 줄어들면 플로팅 창의 위치와 크기를 자동으로 컨테이너 경계 내부로 보정하여 화면 밖 유실을 방지합니다.

---

## 2. 멀티 모니터 OS 브라우저 창 팝아웃 (`popoutView` · `popoutGroup`)

```ts
controller.popoutView('preview');     // 단일 뷰를 OS 새 창으로 분리
controller.popoutGroup('editor-grp'); // 그룹 전체를 OS 새 창으로 분리
controller.dockBackPopoutView('preview'); // 본체 그리드로 즉시 복귀
```

- 호스트 스타일시트(및 Strict CSP `styleNonce`)를 자식 창에 자동 동기화합니다.
- 브라우저 팝업 차단(`window.open === null`) 시 자동으로 본체로 안전 롤백되며, 호스트 창 종료 시 고아(orphan) 팝아웃 창이 남지 않도록 자동 정리됩니다.

---

## 3. 자동 저장(`storageKey`) & JSON 스냅샷 직렬화

```tsx
<RedDokia
  views={views}
  layout={layout}
  storageKey="my-app-workspace-v1"
/>
```

서버 DB 저장이나 프리셋 공유가 필요하면 JSON 스냅샷 API를 사용하세요:

```ts
const json = controller.exportLayoutJson(); // 버전 포함 JSON 직렬화
const ok = controller.importLayoutJson(json); // 유효성 검증 후 즉시 복원
controller.resetLayout(); // 초기 layoutSchema로 원복
```

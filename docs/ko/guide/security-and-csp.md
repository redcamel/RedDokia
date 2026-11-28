# Strict CSP & 프로덕션 가이드

---

## 1. Strict Content Security Policy (CSP) 대응

금융·엔터프라이즈·Electron 환경에서 `style-src 'self'`(인라인 `<style>` 차단) 정책을 사용하는 경우 두 가지 공식 옵션을 제공합니다.

### 방법 A · 정적 CSS 번들링 (`injectStyles: false`) — 가장 권장

```tsx
import 'reddokia/style.css';
import { RedDokia } from 'reddokia/react';

<RedDokia
  views={views}
  layout={layout}
  injectStyles={false}
/>
```

### 방법 B · CSP Nonce 주입 (`styleNonce`)

```tsx
<RedDokia
  views={views}
  layout={layout}
  styleNonce={window.__CSP_NONCE__}
/>
```

`styleNonce`는 메인 문서 `<head>`뿐 아니라 **OS 팝아웃 자식 창(`window.open`)** 에 주입되는 `<style>` 태그에도 동일하게 적용됩니다.

---

## 2. 프로덕션 성능 아키텍처 체크리스트

- **Zero-Unmount 유지**: 뷰 내부에서 `useEffect` 정리 함수가 탭 이동 시 실행되지 않으므로, WebGPU/WebSocket 리소스는 마운트 시 1회 생성하고 영구 언마운트(탭 닫기) 시에만 정리하면 됩니다.
- **리사이즈 최적화**: `onViewResize`는 뷰의 실제 픽셀 크기가 바뀔 때만 발화합니다.
- **프레임워크 간 전환**: 동일한 `layoutSchema.ts`를 공유하므로 Vanilla/React/Vue/Svelte 간 마이그레이션 비용이 거의 없습니다.

---

## 3. 자주 묻는 질문 (FAQ)

### Q. 화면에 아무것도 보이지 않습니다 (`0px` 높이).
`RedDokia`는 부모 컨테이너의 `100%` 높이를 상속합니다. 호스트 엘리먼트에 `height: 100vh` 또는 `flex: 1; min-height: 0`을 지정하세요. (개발 환경에서는 높이가 `0px`일 때 콘솔 경고가 자동 출력됩니다.)

### Q. 팝아웃 창이 열리지 않습니다.
브라우저 팝업 차단이 활성화된 경우 `window.open`이 `null`을 반환합니다. RedDokia는 이 경우 뷰를 유실하지 않고 자동으로 본체 그리드로 롤백합니다. 사용자 클릭 이벤트 핸들러 내부에서 `popoutView()`를 호출하세요.

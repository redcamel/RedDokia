# Strict CSP & 프로덕션 가이드

## 1. Strict Content Security Policy (CSP) 대응

`style-src 'self'` 정책으로 인라인 `<style>`이 차단된 환경에서는 아래 두 방식 중 하나를 사용합니다.

### 방법 A · 정적 CSS 임포트 (`injectStyles: false`) — 권장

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

## 2. 프로덕션 체크리스트

- **Keep-Alive 리소스 정리**: 탭 이동 시 언마운트되지 않으므로 WebGPU·WebSocket 리소스는 마운트 시 1회 생성하고 탭 닫기 시에만 정리합니다.
- **리사이즈 이벤트**: `onViewResize`는 표시 중인 뷰의 픽셀 크기가 바뀔 때만 발화합니다.
- **프레임워크 공용 스키마**: 동일한 `layoutSchema.ts`를 Vanilla·React·Vue·Svelte에서 그대로 재사용합니다.

## 3. 자주 묻는 질문 (FAQ)

### Q. 화면에 아무것도 보이지 않습니다 (`0px` 높이).
호스트 요소에 `height: 100vh` 또는 `flex: 1; min-height: 0` 등 명시적 높이를 지정하세요.

### Q. 팝아웃 창이 열리지 않습니다.
사용자 클릭 핸들러 안에서 `popoutView()`를 호출하세요. 브라우저가 팝업을 차단하면 뷰는 메인 그리드로 자동 롤백됩니다.

# Strict CSP & 프로덕션 가이드

## 1. Strict Content Security Policy (CSP) 대응

`style-src 'self'` 정책으로 런타임 인라인 `<style>` 태그 주입이 차단된 환경에서는 아래 두 방식 중 하나를 사용합니다.

### 방법 A · 정적 CSS 임포트 (`injectStyles: false`) — 권장

번들러(Vite, Webpack, Next.js 등)에서 `reddokia/style.css`를 정적 파일로 로드하고 런타임 `<style>` 주입을 비활성화합니다.

```tsx
import 'reddokia/style.css';
import { RedDokia } from 'reddokia/react';

<RedDokia
  views={views}
  layout={layout}
  injectStyles={false}
/>
```

### 방법 B · CSP Nonce 전파 (`styleNonce`)

서버에서 발급한 요청별 Nonce가 있는 경우 `styleNonce`로 전달합니다.

```tsx
<RedDokia
  views={views}
  layout={layout}
  styleNonce={window.__CSP_NONCE__}
/>
```

`styleNonce`는 메인 문서 `<head>`뿐 아니라 **OS 팝아웃 자식 창(`window.open`)**에 주입되는 `<style>` 태그에도 동일하게 전파됩니다.

## 2. 프로덕션 배포 체크리스트

- **Keep-Alive 리소스 수명주기**: 탭 분할·플로팅·팝아웃 이동 시 컴포넌트가 언마운트되지 않으므로 WebGPU 디바이스, WebGL 컨텍스트, WebSocket 구독은 마운트 시 1회 생성하고 탭이 실제로 닫혀 언마운트될 때만 해제합니다.
- **배치 리사이즈 동기화**: `onViewResize(events)`는 화면에 표시 중인 뷰의 픽셀 크기가 바뀔 때만 프레임당 1회 호출되므로 외부 3D 렌더러나 차트의 리사이즈 트리거로 안전하게 사용할 수 있습니다.
- **스키마 버전 관리 (`storageKey`)**: 배포 업데이트로 기본 레이아웃 구조를 크게 개편했을 때는 `storageKey="my-workspace-v2"`처럼 버전 접미사를 올려 이전 `localStorage` 스냅샷과 충돌하지 않게 관리하세요.
- **자주 겪는 문제 해결**: 높이 `0px`, SSR 하이드레이션, 팝업 차단 등의 해결법은 [트러블슈팅 & FAQ](./troubleshooting)를 참고하세요.

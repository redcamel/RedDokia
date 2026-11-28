# 실전 레시피 & 트러블슈팅 (FAQ)

## 1. 화면이 비어 있거나 높이가 `0px`로 나옵니다
RedDokia는 부모 컨테이너의 `100% × 100%`를 채우므로 호스트 요소에 명시적 높이가 필요합니다.

```css
/* 방법 1: 뷰포트 전체 */
.workspace-host {
  width: 100vw;
  height: 100vh;
}

/* 방법 2: Flex 레이아웃 내부 */
.workspace-host {
  flex: 1;
  min-height: 0;
}
```

## 2. Next.js / Nuxt / SvelteKit SSR에서 에러나 경고가 나나요?
- **React (`reddokia/react`)**: SSR 시 빈 `reddokia-react-host`를 렌더링해 Hydration Mismatch를 방지합니다. Next.js App Router에서는 `'use client'`를 추가하세요.
- **스타일 주입**: `ensureRedDokiaStyles()`는 `typeof document !== 'undefined'` 가드가 적용되어 서버 import가 안전합니다.

## 3. 팝아웃(`popoutView`)이 브라우저에서 차단됩니다
`window.open()`은 사용자 클릭 핸들러 안에서 동기 호출해야 합니다. 차단 시 뷰는 원래 그룹으로 자동 롤백됩니다.

## 4. Strict CSP 환경에서 인라인 `<style>`이 차단됩니다
`injectStyles={false}`와 정적 CSS 임포트 또는 `styleNonce`를 사용하세요.

```ts
import 'reddokia/style.css';
```

자세한 설정은 [보안 & Strict CSP](./security-and-csp) 가이드를 참고하세요.

## 5. WebGPU / Three.js / 차트 캔버스를 리사이즈에 동기화하려면?
`onViewResize(events)`는 프레임당 1회 변경된 뷰의 `width`, `height`, `left`, `top`, 호스트 `element`를 전달합니다.

```ts
onViewResize={(events) => {
  const vp = events['viewport'];
  if (!vp) return;
  renderer.setSize(vp.width, vp.height);
}}
```

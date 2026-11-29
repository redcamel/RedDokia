# 실전 레시피 & 트러블슈팅 (FAQ)

## 1. 화면이 비어 있거나 높이가 `0px`로 나옵니다
RedDokia는 부모 컨테이너의 `100% × 100%`를 채우므로 호스트 요소에 명시적 높이가 필요합니다.

```css
/* 방법 1: 뷰포트 전체 */
.workspace-host {
  width: 100vw;
  height: 100vh;
}

/* 방법 2: Flex 컬럼 레이아웃 내부 */
.workspace-host {
  flex: 1;
  min-height: 0;
}
```

## 2. Next.js / Nuxt / SvelteKit SSR에서 에러나 경고가 나나요?
- **React (`reddokia/react`)**: SSR 시 빈 `reddokia-react-host`를 렌더링해 Hydration Mismatch를 방지합니다. Next.js App Router에서는 `'use client'`를 추가하세요.
- **스타일 주입**: `ensureRedDokiaStyles()`는 `typeof document !== 'undefined'` 가드가 적용되어 서버 import가 안전합니다.

## 3. 팝아웃(`popoutView`)이 브라우저에서 차단됩니다
`window.open()`은 사용자 클릭 이벤트 핸들러 안에서 동기적으로 호출해야 합니다. 브라우저가 팝업을 차단하면 뷰는 손실 없이 원래 도킹 그룹으로 자동 롤백됩니다.

## 4. Strict CSP 환경에서 인라인 `<style>`이 차단됩니다
`injectStyles={false}`와 정적 CSS 임포트(`import 'reddokia/style.css'`) 또는 `styleNonce`를 사용하세요. 자세한 설정은 [Strict CSP & 프로덕션 가이드](./security-and-csp)를 참고하세요.

## 5. WebGPU / Three.js / 차트 캔버스를 리사이즈에 동기화하려면?
`onViewResize(events)`는 프레임당 1회 변경된 뷰의 `width`, `height`, `left`, `top`, 그리고 영구 호스트 DOM인 `element`를 전달합니다.

```ts
onViewResize={(events) => {
  const vp = events['viewport'];
  if (!vp) return;
  renderer.setSize(vp.width, vp.height);
}}
```

## 6. `storageKey` 사용 중 초기 `layoutSchema`를 수정했는데 화면에 반영되지 않습니다
`storageKey`가 활성화되어 있으면 `localStorage`에 저장된 사용자 레이아웃이 초기 `layout` prop보다 우선 복원됩니다.
- **개발 중 초기화**: `controller.resetLayout()`을 호출하면 `localStorage` 캐시를 초기 `layoutSchema`로 즉시 리셋합니다.
- **배포 버전 업그레이드**: 레이아웃 구조를 개편해 배포할 때는 `storageKey="my-app-layout-v2"`처럼 키 버전을 올리면 새 레이아웃이 깔끔하게 적용됩니다.

## 7. 동일한 컴포넌트로 여러 탭을 동적으로 열려면 어떻게 하나요?
`views`에 베이스가 될 템플릿 뷰 하나를 등록한 뒤, `controller.openView(newViewId, { templateId, title, params })`로 복제 인스턴스를 생성하세요. 각 탭은 고유한 `viewId`와 `params`를 `RedDokiaViewRenderProps`로 전달받으며, 원본 템플릿의 `icon`, `groupActions`, `tabContextMenu` 설정을 자동으로 상속합니다.

## 8. 패널 안에 `<iframe>`이 있을 때 드래그·리사이즈가 끊기지 않나요?
드래그·새시 리사이즈가 시작되면 RedDokia가 `document.body`에 `data-reddokia-dragging` 속성을 부여해 전역 포인터 캡처가 안정적으로 유지되도록 처리합니다. 내부 `<iframe>`이 포인터를 가로채는 커스텀 위젯이 있다면 아래 한 줄만 추가하세요.

```css
body[data-reddokia-dragging] iframe {
  pointer-events: none;
}
```

## 9. 아이패드·태블릿 등 터치 기기에서도 드래그·리사이즈가 되나요?
네. 탭(`.rd-tab`), 분할 새시(`.rd-sash`), 플로팅 창 헤더(`.rd-floating-header`), 8방향 리사이즈 핸들(`.rd-floating-resize-handle`), EdgeBar 버튼(`.rd-edgebar__btn`)은 모두 `PointerEvent`와 `touch-action: none`을 기본 적용해 브라우저 스크롤 간섭 없이 터치 조작이 가능합니다. 단, OS 팝아웃(`window.open`)은 모바일 브라우저 정책상 새 탭으로 열리거나 차단될 수 있습니다.

## 10. 사용자가 레이아웃을 수정하지 못하게 잠글 수 있나요?
특정 그룹에 `locked: true` 또는 `showHeader: false`를 지정하면 탭 드래그·닫기·분할을 차단한 고정 대시보드를 만들 수 있습니다. 자세한 예제는 <a href="../../../examples/?step=locked-and-headerless" target="_self">STEP 06 · 잠금 &amp; 헤더리스</a>를 참고하세요.

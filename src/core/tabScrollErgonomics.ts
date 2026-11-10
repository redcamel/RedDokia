/**
 * Updates `data-can-scroll-left` and `data-can-scroll-right` attributes on a tab bar element.
 * @ko 탭 바 요소의 좌우 스크롤 가능 여부에 따라 `data-can-scroll-left` 및 `data-can-scroll-right` 속성을 동기화합니다.
 *
 * @remarks
 * Guards DOM `setAttribute` writes so scroll ticks do not trigger redundant attribute mutations when boundary states remain unchanged.
 * @ko @remarks
 * 스크롤 이벤트마다 불필요한 DOM 속성 변경이 발생하지 않도록 상태가 실제로 바뀔 때만 `setAttribute`를 호출합니다.
 *
 * @param el - Scrollable tab list container element, or `null`.
 * @ko @param el - 스크롤 가능한 탭 목록 컨테이너 요소 또는 `null`.
 */
export function syncTabListScrollIndicators(el: HTMLElement | null): void {
  if (!el) return;
  const canLeft = el.scrollLeft > 2;
  const canRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
  const nextLeft = canLeft ? 'true' : 'false';
  const nextRight = canRight ? 'true' : 'false';

  // Guard DOM attribute writes to avoid redundant style invalidations on scroll ticks
  if (el.getAttribute('data-can-scroll-left') !== nextLeft) {
    el.setAttribute('data-can-scroll-left', nextLeft);
  }
  if (el.getAttribute('data-can-scroll-right') !== nextRight) {
    el.setAttribute('data-can-scroll-right', nextRight);
  }
}

/**
 * Auto-scrolls an overflowing tab bar horizontally when a dragged pointer nears its left or right edge.
 * @ko 드래그 중인 포인터가 오버플로우된 탭 바의 좌우 가장자리에 접근하면 수평 자동 스크롤을 수행합니다.
 *
 * @param el - Scrollable tab list container element, or `null`.
 * @ko @param el - 스크롤 가능한 탭 목록 컨테이너 요소 또는 `null`.
 * @param clientX - Pointer viewport X coordinate in pixels.
 * @ko @param clientX - 포인터의 뷰포트 X 좌표 (px).
 * @returns `true` if `scrollLeft` changed during this step; otherwise `false`.
 * @ko @returns 이번 호출로 `scrollLeft` 값이 변경되었으면 `true`, 아니면 `false`.
 */
export function applyTabDragEdgeAutoScroll(
  el: HTMLElement | null,
  clientX: number
): boolean {
  if (!el || el.scrollWidth <= el.clientWidth) return false;
  const rect = el.getBoundingClientRect();
  const edgeThreshold = 36;
  const maxStep = 10;
  const prevScroll = el.scrollLeft;

  // Scale scroll step proportionally to pointer proximity within the edge zone
  if (clientX >= rect.left && clientX < rect.left + edgeThreshold) {
    const ratio = 1 - (clientX - rect.left) / edgeThreshold;
    el.scrollLeft = Math.max(0, prevScroll - Math.ceil(maxStep * ratio));
    syncTabListScrollIndicators(el);
    return el.scrollLeft !== prevScroll;
  } else if (clientX <= rect.right && clientX > rect.right - edgeThreshold) {
    const ratio = 1 - (rect.right - clientX) / edgeThreshold;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    el.scrollLeft = Math.min(maxScroll, prevScroll + Math.ceil(maxStep * ratio));
    syncTabListScrollIndicators(el);
    return el.scrollLeft !== prevScroll;
  }
  return false;
}

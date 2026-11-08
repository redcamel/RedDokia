/**
 * SPEC 26: 탭 바 오버플로우 스크롤 인디케이터 동기화 및 드래그 가장자리 자동 스크롤
 * - 고빈도 스크롤/포인터 이벤트에서 힙 메모리 할당(임시 객체/배열 생성) 없이 DOM 속성만 직접 갱신합니다.
 */
export function syncTabListScrollIndicators(el: HTMLElement | null): void {
  if (!el) return;
  const canLeft = el.scrollLeft > 2;
  const canRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
  const nextLeft = canLeft ? 'true' : 'false';
  const nextRight = canRight ? 'true' : 'false';

  if (el.getAttribute('data-can-scroll-left') !== nextLeft) {
    el.setAttribute('data-can-scroll-left', nextLeft);
  }
  if (el.getAttribute('data-can-scroll-right') !== nextRight) {
    el.setAttribute('data-can-scroll-right', nextRight);
  }
}

/**
 * 탭 드래그 중 포인터가 탭 바 좌/우 36px 가장자리에 접근하면 자동 스크롤을 수행합니다.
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

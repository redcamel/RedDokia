/**
 * [EN] Compares global `groupActions` (left panel) against per-view `viewSchema.groupActions` (right panel).
 * [KO] 전역 `groupActions`(좌측)와 개별 뷰 전용 `viewSchema.groupActions`(우측) 헤더 액션을 비교합니다.
 */
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function GroupActionsTabPanel(
  container: HTMLElement,
  initialCtx: RedDokiaViewRenderProps
) {
  const wrap = document.createElement('div');
  wrap.style.padding = '18px';
  wrap.style.fontSize = '13px';
  wrap.style.lineHeight = '1.65';

  const titleEl = document.createElement('h3');
  titleEl.style.margin = '0 0 8px';

  const descEl = document.createElement('p');
  descEl.style.margin = '0 0 10px';
  descEl.style.opacity = '0.85';

  const hintEl = document.createElement('p');
  hintEl.style.margin = '0';
  hintEl.style.fontSize = '12px';
  hintEl.style.opacity = '0.65';

  wrap.append(titleEl, descEl, hintEl);
  container.appendChild(wrap);

  const render = (ctx: RedDokiaViewRenderProps) => {
    const isPerView = ctx.viewId === 'per-view-actions-tab';
    titleEl.textContent = ctx.viewSchema?.title || ctx.viewId;
    descEl.innerHTML = isPerView
      ? 'This tab declares its own <code>viewSchema.groupActions</code>. When active, the group header buttons switch to <strong>● (Toggle Dirty)</strong> and <strong>★ (Highlight Icon)</strong>.'
      : 'This tab uses the global <code>groupActions</code> prop on <code>new RedDokia(...)</code>. When active, the group header shows <strong>+ (Add Tab)</strong> and <strong>◫ (Split Right)</strong>.';
    hintEl.innerHTML = `Compare the header buttons on the left and right panels (<code>${ctx.groupId}</code>), or drag both tabs into one group to watch them swap automatically.`;
  };

  render(initialCtx);
  return {
    update: render,
    unmount() {
      wrap.remove();
    },
  };
}

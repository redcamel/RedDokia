import { type RedDokiaGroupActionsRenderProps, } from 'reddokia';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';

/**
 * [EN] Per-view custom header actions declared directly on `viewSchema.groupActions` (Vanilla DOM).
 * [KO] `viewSchema.groupActions`에 직접 선언되는 개별 뷰 전용 헤더 액션 버튼입니다 (Vanilla DOM).
 */
export default function PerViewActions(
  container: HTMLElement,
  initialCtx: RedDokiaGroupActionsRenderProps
) {
  let ctx = initialCtx;

  const dirtyBtn = document.createElement('button');
  dirtyBtn.type = 'button';
  dirtyBtn.className = 'rd-group-action-btn';
  dirtyBtn.dataset.testid = 'per-view-dirty-btn';
  dirtyBtn.textContent = '●';

  const highlightBtn = document.createElement('button');
  highlightBtn.type = 'button';
  highlightBtn.className = 'rd-group-action-btn';
  highlightBtn.dataset.testid = 'per-view-highlight-btn';
  highlightBtn.textContent = '★';

  const syncTitles = () => {
    dirtyBtn.title = ctx.viewSchema?.dirty ? 'Mark tab saved' : 'Mark tab dirty';
    highlightBtn.title =
      ctx.viewSchema?.icon === sparklesIcon
        ? 'Restore default icon'
        : 'Highlight tab icon';
  };
  syncTitles();

  const onToggleDirty = () => {
    if (!ctx.activeViewId) return;
    ctx.controller.updateView(ctx.activeViewId, { dirty: !ctx.viewSchema?.dirty });
  };

  const onToggleHighlight = () => {
    if (!ctx.activeViewId) return;
    const isHighlighted = ctx.viewSchema?.icon === sparklesIcon;
    ctx.controller.updateView(ctx.activeViewId, {
      icon: isHighlighted ? slidersIcon : sparklesIcon,
    });
  };

  dirtyBtn.addEventListener('click', onToggleDirty);
  highlightBtn.addEventListener('click', onToggleHighlight);
  container.append(dirtyBtn, highlightBtn);

  return {
    update(nextCtx: RedDokiaGroupActionsRenderProps) {
      ctx = nextCtx;
      syncTitles();
    },
    unmount() {
      dirtyBtn.removeEventListener('click', onToggleDirty);
      highlightBtn.removeEventListener('click', onToggleHighlight);
      dirtyBtn.remove();
      highlightBtn.remove();
    },
  };
}

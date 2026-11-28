import type { RedDokiaGroupActionsRenderProps } from 'reddokia';
import slidersIcon from '../../../common/icons/sliders.svg?raw';
import sparklesIcon from '../../../common/icons/sparkles.svg?raw';

/**
 * [EN] Per-view custom header actions declared directly on `viewSchema.groupActions` for the `per-view-actions-tab` view.
 * [KO] `per-view-actions-tab` 뷰의 `viewSchema.groupActions`에 직접 선언되는 개별 뷰 전용 헤더 액션 버튼입니다.
 */
export default function PerViewActions({
  activeViewId,
  viewSchema,
  controller,
}: RedDokiaGroupActionsRenderProps) {
  if (!activeViewId) return null;
  const isDirty = Boolean(viewSchema?.dirty);
  const isHighlighted = viewSchema?.icon === sparklesIcon;

  return (
    <>
      <button
        type="button"
        className="rd-group-action-btn"
        title={isDirty ? 'Mark tab saved' : 'Mark tab dirty'}
        data-testid="per-view-dirty-btn"
        onClick={() => controller.updateView(activeViewId, { dirty: !isDirty })}
      >
        ●
      </button>
      <button
        type="button"
        className="rd-group-action-btn"
        title={isHighlighted ? 'Restore default icon' : 'Highlight tab icon'}
        data-testid="per-view-highlight-btn"
        onClick={() =>
          controller.updateView(activeViewId, {
            icon: isHighlighted ? slidersIcon : sparklesIcon,
          })
        }
      >
        ★
      </button>
    </>
  );
}

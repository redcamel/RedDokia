import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

let noteSeq = 1;

/**
 * [EN] Custom group header actions rendered on the right side of each docked group tab bar (`renderGroupActions`).
 * [KO] 각 도킹 그룹 탭 바 우측에 렌더링되는 커스텀 액션 버튼(`renderGroupActions`)입니다.
 */
export default function GroupActions({
  groupId,
  activeViewId,
  views,
  controller,
}: RedDokiaGroupActionsRenderProps) {
  const handleAddTab = () => {
    const templateId = activeViewId || views[0];
    if (!templateId) return;
    const n = noteSeq++;
    controller.openView(`quick-note-${n}`, {
      templateId,
      targetGroupId: groupId,
      title: `Quick Note #${n}`,
    });
  };

  const handleStarActive = () => {
    if (!activeViewId) return;
    controller.updateView(activeViewId, { badge: '★' });
  };

  return (
    <>
      <button
        type="button"
        className="rd-group-action-btn"
        title="Add tab to this group"
        data-testid="custom-group-add-btn"
        onClick={handleAddTab}
      >
        +
      </button>
      <button
        type="button"
        className="rd-group-action-btn"
        title="Star active tab"
        data-testid="custom-group-star-btn"
        onClick={handleStarActive}
      >
        ★
      </button>
    </>
  );
}

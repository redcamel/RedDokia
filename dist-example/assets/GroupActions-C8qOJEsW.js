var e=`import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

let nextNoteIndex = 1;

/**
 * [EN] Custom group header actions rendered on the right side of each docked group tab bar (\`renderGroupActions\`).
 * [KO] 각 도킹 그룹 탭 바 우측에 렌더링되는 커스텀 액션 버튼(\`renderGroupActions\`)입니다.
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
    const noteIndex = nextNoteIndex++;
    controller.openView(\`quick-note-\${noteIndex}\`, {
      templateId,
      targetGroupId: groupId,
      title: \`Quick Note #\${noteIndex}\`,
    });
  };

  const handleSplitRight = () => {
    controller.splitGroup(groupId, 'horizontal');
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
        title="Split group right"
        data-testid="custom-group-split-btn"
        onClick={handleSplitRight}
      >
        ◫
      </button>
    </>
  );
}
`;export{e as default};
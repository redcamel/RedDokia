var e=`import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

let nextNoteIndex = 1;

/**
 * [EN] Pure DOM group header actions slot handler (\`renderGroupActions\`).
 * [KO] 순수 DOM 그룹 헤더 우측 커스텀 액션 슬롯 핸들러(\`renderGroupActions\`)입니다.
 */
export default function GroupActions(
  container: HTMLElement,
  initialProps: RedDokiaGroupActionsRenderProps
) {
  let current = initialProps;

  const addBtn = document.createElement('button');
  addBtn.type = 'button';
  addBtn.className = 'rd-group-action-btn';
  addBtn.title = 'Add tab to this group';
  addBtn.setAttribute('data-testid', 'custom-group-add-btn');
  addBtn.textContent = '+';
  addBtn.addEventListener('click', () => {
    const templateId = current.activeViewId || current.views[0];
    if (!templateId) return;
    const noteIndex = nextNoteIndex++;
    current.controller.openView(\`quick-note-\${noteIndex}\`, {
      templateId,
      targetGroupId: current.groupId,
      title: \`Quick Note #\${noteIndex}\`,
    });
  });

  const splitBtn = document.createElement('button');
  splitBtn.type = 'button';
  splitBtn.className = 'rd-group-action-btn';
  splitBtn.title = 'Split group right';
  splitBtn.setAttribute('data-testid', 'custom-group-split-btn');
  splitBtn.textContent = '◫';
  splitBtn.addEventListener('click', () => {
    current.controller.splitGroup(current.groupId, 'horizontal');
  });

  container.appendChild(addBtn);
  container.appendChild(splitBtn);

  return {
    update: (next: RedDokiaGroupActionsRenderProps) => {
      current = next;
    },
  };
}
`;export{e as default};
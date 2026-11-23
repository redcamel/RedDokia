import type { RedDokiaGroupActionsRenderProps } from 'reddokia';

let noteSeq = 1;

/**
 * [EN] Pure DOM group header actions slot handler (`renderGroupActions`).
 * [KO] 순수 DOM 그룹 헤더 우측 커스텀 액션 슬롯 핸들러(`renderGroupActions`)입니다.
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
    const n = noteSeq++;
    current.controller.openView(`quick-note-${n}`, {
      templateId,
      targetGroupId: current.groupId,
      title: `Quick Note #${n}`,
    });
  });

  const starBtn = document.createElement('button');
  starBtn.type = 'button';
  starBtn.className = 'rd-group-action-btn';
  starBtn.title = 'Star active tab';
  starBtn.setAttribute('data-testid', 'custom-group-star-btn');
  starBtn.textContent = '★';
  starBtn.addEventListener('click', () => {
    if (!current.activeViewId) return;
    current.controller.updateView(current.activeViewId, { badge: '★' });
  });

  container.appendChild(addBtn);
  container.appendChild(starBtn);

  return {
    update: (next: RedDokiaGroupActionsRenderProps) => {
      current = next;
    },
  };
}

var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

/**
 * [EN] Pure DOM panel mount handler demonstrating async tab close interception (\`onBeforeCloseView\`).
 * [KO] 비동기 탭 닫기 가드(\`onBeforeCloseView\`) 동작을 시연하는 순수 DOM 마운트 핸들러입니다.
 */
const CloseGuardPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps: RedDokiaViewRenderProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <ul>
        <li data-dirty-item></li>
        <li><code>onBeforeCloseView</code> returns a <code>Promise&lt;boolean&gt;</code> before closing the tab</li>
      </ul>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-toggle-dirty></button>
        <button type="button" data-close-btn>
          Attempt Close Tab
        </button>
        <button type="button" data-reopen-btn>
          Reopen All
        </button>
      </div>
    </div>
  \`;

  const titleEl = container.querySelector('[data-title]')!;
  const dirtyItemEl = container.querySelector('[data-dirty-item]')!;
  const toggleBtn = container.querySelector<HTMLButtonElement>('[data-toggle-dirty]')!;
  const closeBtn = container.querySelector<HTMLButtonElement>('[data-close-btn]')!;
  const reopenBtn = container.querySelector<HTMLButtonElement>('[data-reopen-btn]')!;

  toggleBtn.addEventListener('click', () => {
    const isDirty = Boolean(currentProps.viewSpec?.dirty);
    currentProps.controller.setViewDirty(currentProps.viewId, !isDirty);
  });

  closeBtn.addEventListener('click', () => {
    currentProps.controller.closeView(currentProps.viewId);
  });

  reopenBtn.addEventListener('click', () => {
    currentProps.controller.resetLayout();
  });

  const syncDOM = (p: RedDokiaViewRenderProps) => {
    currentProps = p;
    const isDirty = Boolean(p.viewSpec?.dirty);
    titleEl.textContent = p.viewSpec?.title ?? p.viewId;
    dirtyItemEl.innerHTML = \`<code>dirty: \${String(isDirty)}</code> — \${
      isDirty ? 'Protected by async close modal' : 'Closes immediately'
    }\`;
    toggleBtn.textContent = \`Toggle Dirty (\${isDirty ? 'Mark Saved' : 'Mark Unsaved'})\`;
  };

  syncDOM(initialProps);

  return {
    update: (nextProps) => {
      syncDOM(nextProps);
    },
  };
};

export default CloseGuardPanel;
`;export{e as default};
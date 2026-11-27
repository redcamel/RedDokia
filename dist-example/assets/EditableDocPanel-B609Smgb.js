var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const EditableDocPanel: RedDokiaViewMountHandler = (
  container,
  initialProps
) => {
  let currentProps = initialProps;
  let isHeaderVisible = false;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3>Editable Group</h3>
      <p>Try dragging this tab over the right preview panel — drops are blocked while <code>locked: true</code> is active.</p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap">
        <button type="button" data-header>Toggle Right Header (HIDDEN)</button>
        <button type="button" data-lock>Toggle Right Lock</button>
      </div>
    </div>
  \`;

  const headerBtn = container.querySelector<HTMLButtonElement>('[data-header]')!;
  const lockBtn = container.querySelector<HTMLButtonElement>('[data-lock]')!;

  headerBtn.addEventListener('click', () => {
    const shouldShowHeader = !isHeaderVisible;
    isHeaderVisible = shouldShowHeader;
    headerBtn.textContent = \`Toggle Right Header (\${shouldShowHeader ? 'SHOWN' : 'HIDDEN'})\`;
    currentProps.controller.setGroupOptions('kiosk-preview', {
      showHeader: shouldShowHeader,
    });
  });

  lockBtn.addEventListener('click', () => {
    currentProps.controller.toggleGroupLock('kiosk-preview');
  });

  return {
    update(props: RedDokiaViewRenderProps) {
      currentProps = props;
    },
  };
};

export default EditableDocPanel;
`;export{e as default};
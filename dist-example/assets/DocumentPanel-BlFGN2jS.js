var e=`import type {
  RedDokiaViewMountHandler,
  RedDokiaViewRenderProps,
} from 'reddokia';

const DocumentPanel: RedDokiaViewMountHandler = (container, initialProps) => {
  let currentProps = initialProps;

  container.innerHTML = \`
    <div style="padding: 20px">
      <h3 data-title></h3>
      <p>Close all tabs in this <code>contents</code> group to trigger <code>renderEmptyContents</code>.</p>
      <button type="button" data-close-all>Close All Tabs</button>
    </div>
  \`;

  const titleEl = container.querySelector<HTMLElement>('[data-title]')!;
  const closeBtn = container.querySelector<HTMLButtonElement>('[data-close-all]')!;

  const syncDom = (props: RedDokiaViewRenderProps) => {
    currentProps = props;
    titleEl.textContent = props.viewSpec?.title ?? props.viewId;
  };

  syncDom(initialProps);

  closeBtn.addEventListener('click', () => {
    currentProps.controller.closeAllViews();
  });

  return { update: syncDom };
};

export default DocumentPanel;
`;export{e as default};
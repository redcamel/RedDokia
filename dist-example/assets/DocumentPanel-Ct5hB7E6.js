var e=`import type { RedDokiaViewRenderProps } from 'reddokia';

export default function DocumentPanel({
  viewId,
  viewSpec,
  controller,
}: RedDokiaViewRenderProps) {
  return (
    <div style={{ padding: 20 }}>
      <h3>{viewSpec?.title ?? viewId}</h3>
      <p>
        Close all tabs in this <code>contents</code> group to trigger{' '}
        <code>renderEmptyContents</code>.
      </p>
      <button type="button" onClick={() => controller.closeAllViews()}>
        Close All Tabs
      </button>
    </div>
  );
}
`;export{e as default};
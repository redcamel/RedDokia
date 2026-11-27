var e=`import type { RedDokiaEmptyContentsRenderProps } from 'reddokia';

export default function EmptyContents({
  controller,
}: RedDokiaEmptyContentsRenderProps) {
  return (
    <div style={{ padding: 24, textAlign: 'center' }}>
      <h3>Contents Stage Stays Open</h3>
      <p>
        When all tabs in <code>contents</code> are closed, the workspace stays
        open and renders <code>renderEmptyContents</code>.
      </p>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button type="button" onClick={() => controller.openView('main-doc')}>
          Reopen Document A
        </button>
        <button type="button" onClick={() => controller.openView('readme-doc')}>
          Reopen README.md
        </button>
      </div>
    </div>
  );
}
`;export{e as default};
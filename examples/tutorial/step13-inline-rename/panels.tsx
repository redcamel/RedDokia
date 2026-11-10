import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

export const InlineRenamePanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  controller
}) => {
  const isRenamable = viewSpec?.renamable !== false;
  const [draft, setDraft] = React.useState(viewSpec?.title ?? viewId);

  React.useEffect(() => {
    if (viewSpec?.title) setDraft(viewSpec.title);
  }, [viewSpec?.title]);

  return (
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        padding: 16,
        background: 'var(--rd-editor-bg)',
        color: 'var(--rd-text-main)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ fontSize: 15, fontWeight: 700 }}>{viewSpec?.title ?? viewId}</span>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 999,
            fontSize: 11,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isRenamable ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
          }}
        >
          {isRenamable ? 'renamable: true' : 'renamable: false (Locked)'}
        </span>
      </div>

      <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
        {isRenamable
          ? 'Double-click this tab header, press F2 while the tab is focused, or right-click the tab to rename inline.'
          : 'This configuration tab sets renamable: false, preventing accidental inline title edits.'}
      </div>

      {isRenamable && (
        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          <input
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            style={{
              padding: '6px 10px',
              borderRadius: 6,
              border: '1px solid var(--rd-border)',
              background: 'var(--rd-panel-bg)',
              color: 'var(--rd-text-main)',
              fontFamily: 'var(--rd-font-mono)',
              fontSize: 12
            }}
          />
          <button
            type="button"
            onClick={() => draft.trim() && controller.renameView(viewId, draft.trim())}
            style={{
              padding: '6px 12px',
              borderRadius: 6,
              border: '1px solid var(--rd-accent)',
              background: 'var(--rd-accent)',
              color: '#ffffff',
              fontSize: 12,
              fontWeight: 600,
              cursor: 'pointer'
            }}
          >
            controller.renameView()
          </button>
        </div>
      )}
    </div>
  );
};

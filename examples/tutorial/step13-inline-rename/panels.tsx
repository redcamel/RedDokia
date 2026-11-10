import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'auto'
};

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
    <div style={rootStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            lineHeight: 1.35
          }}
        >
          {viewSpec?.title ?? viewId}
        </span>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 26,
            boxSizing: 'border-box',
            padding: '4px 10px',
            borderRadius: 999,
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--rd-font-mono)',
            border: '1px solid var(--rd-border)',
            color: isRenamable ? 'var(--rd-accent-teal)' : 'var(--rd-text-muted)'
          }}
        >
          {isRenamable ? 'renamable: true' : 'renamable: false (Locked)'}
        </span>
      </div>

      <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
        {isRenamable
          ? 'Double-click this tab header, press F2 while the tab is focused, or right-click the tab to rename inline.'
          : 'This configuration tab sets renamable: false, preventing accidental inline title edits.'}
      </div>

      {isRenamable && (
        <div
          style={{
            padding: '14px 16px',
            borderRadius: 10,
            background: 'var(--rd-panel-bg)',
            border: '1px solid var(--rd-border)',
            display: 'flex',
            gap: 10,
            alignItems: 'center',
            flexWrap: 'wrap'
          }}
        >
          <input
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            style={{
              minHeight: 34,
              boxSizing: 'border-box',
              padding: '8px 14px',
              borderRadius: 8,
              border: '1px solid var(--rd-border)',
              background: 'var(--rd-editor-bg)',
              color: 'var(--rd-text-main)',
              fontFamily: 'var(--rd-font-mono)',
              fontSize: 13
            }}
          />
          <button
            type="button"
            onClick={() => draft.trim() && controller.renameView(viewId, draft.trim())}
            style={{
              minHeight: 34,
              padding: '8px 14px',
              borderRadius: 8,
              border: '1px solid var(--rd-accent)',
              background: 'var(--rd-accent)',
              color: '#ffffff',
              fontSize: 13,
              fontWeight: 600,
              fontFamily: 'var(--rd-font-mono)',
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

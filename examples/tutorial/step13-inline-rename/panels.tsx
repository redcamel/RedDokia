import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const pillRenamableStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-accent-teal)'
};

const pillLockedStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: '26px',
  boxSizing: 'border-box',
  padding: '4px 10px',
  borderRadius: '999px',
  fontSize: '12px',
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-muted)'
};

const formCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  flexWrap: 'wrap'
};

const renameInputStyle: React.CSSProperties = {
  minHeight: '36px',
  boxSizing: 'border-box',
  padding: '8px 14px',
  borderRadius: '8px',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13.5px',
  outline: 'none',
  background: 'var(--rd-editor-bg)'
};

const renameBtnStyle: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  fontFamily: 'var(--rd-font-mono)'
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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-title">{viewSpec?.title ?? viewId}</span>
        <span style={isRenamable ? pillRenamableStyle : pillLockedStyle}>
          {isRenamable ? 'renamable: true' : 'renamable: false (Locked)'}
        </span>
      </div>

      <div className="rd-panel-body">
        {isRenamable
          ? 'Double-click this tab header, press F2 while the tab is focused, or right-click the tab to rename inline.'
          : 'This configuration tab sets renamable: false, preventing accidental inline title edits.'}
      </div>

      {isRenamable && (
        <div style={formCardStyle}>
          <input
            type="text"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            style={renameInputStyle}
          />
          <button
            type="button"
            onClick={() => draft.trim() && controller.renameView(viewId, draft.trim())}
            style={renameBtnStyle}
          >
            controller.renameView()
          </button>
        </div>
      )}
    </div>
  );
};

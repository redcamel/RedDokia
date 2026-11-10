import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const pillRenamableStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-accent-teal)'
};

const pillLockedStyle: React.CSSProperties = {
  ...panelStyles.pill,
  color: 'var(--rd-text-muted)'
};

const formCardStyle: React.CSSProperties = {
  ...panelStyles.card,
  ...panelStyles.row
};

const renameInputStyle: React.CSSProperties = {
  ...panelStyles.input,
  background: 'var(--rd-editor-bg)'
};

const renameBtnStyle: React.CSSProperties = {
  ...panelStyles.btnPrimary,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={panelStyles.title}>{viewSpec?.title ?? viewId}</span>
        <span style={isRenamable ? pillRenamableStyle : pillLockedStyle}>
          {isRenamable ? 'renamable: true' : 'renamable: false (Locked)'}
        </span>
      </div>

      <div style={panelStyles.body}>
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

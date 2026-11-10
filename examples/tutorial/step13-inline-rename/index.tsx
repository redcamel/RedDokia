import React, { useEffect, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step13LayoutSchema } from './layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
};

const HOST_BAR_STYLE: React.CSSProperties = {
  minHeight: 40,
  padding: '6px 16px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  flexWrap: 'wrap',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  flexShrink: 0,
};

const HOST_LABEL_STYLE: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 12.5,
  fontWeight: 600,
};

const HOST_VALUE_STYLE: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
  fontSize: 13,
  fontWeight: 600,
};

const STAGE_WRAP_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
};

export function Step13InlineRenameExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [lastRenamed, setLastRenamed] = useState<string>(
    'None yet — double-click a shader tab or press F2'
  );
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={HOST_BAR_STYLE}>
        <span style={HOST_LABEL_STYLE}>onRenameView payload:</span>
        <span style={HOST_VALUE_STYLE}>{lastRenamed}</span>
      </div>
      <div style={STAGE_WRAP_STYLE}>
        <RedDokiaWorkbench
          views={step13ViewsSchema}
          defaultLayout={step13LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...props}
          onRenameView={(viewId, newTitle) => {
            setLastRenamed(`${viewId} -> ${newTitle}`);
            props.onRenameView?.(viewId, newTitle);
          }}
          onLayoutChange={state => {
            setThemeId(state.themeId);
            props.onLayoutChange?.(state);
          }}
        />
      </div>
    </div>
  );
}

export default Step13InlineRenameExample;

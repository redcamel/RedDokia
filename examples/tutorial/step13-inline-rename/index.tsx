import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaWorkbenchProps } from 'reddokia';
import { step13LayoutSchema } from './layoutSchema';
import { step13ViewsSchema } from './viewsSchema';

export function Step13InlineRenameExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  const [lastRenamed, setLastRenamed] = React.useState<string>(
    'None yet — double-click a shader tab or press F2'
  );
  const [themeId, setThemeId] = React.useState<string>(props.defaultThemeId ?? 'dark');

  React.useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  return (
    <div
      data-reddokia-theme={themeId}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--rd-shell-bg)'
      }}
    >
      <div
        style={{
          minHeight: 38,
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
          flexShrink: 0
        }}
      >
        <span style={{ color: 'var(--rd-text-muted)', fontSize: 12.5, fontWeight: 600 }}>
          onRenameView payload:
        </span>
        <span style={{ color: 'var(--rd-accent-teal)', fontSize: 13, fontWeight: 600 }}>
          {lastRenamed}
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokiaWorkbench
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...props}
          views={props.views ?? step13ViewsSchema}
          defaultLayout={props.defaultLayout ?? step13LayoutSchema}
          onRenameView={(viewId, newTitle) => {
            setLastRenamed(`${viewId} -> ${newTitle}`);
            props.onRenameView?.(viewId, newTitle);
          }}
          onReady={ctrl => {
            props.onReady?.(ctrl);
          }}
          onLayoutChange={state => {
            setThemeId(state.themeId);
            props.onLayoutChange?.(state);
          }}
          onViewResize={event => {
            props.onViewResize?.(event);
          }}
        />
      </div>
    </div>
  );
}

export default Step13InlineRenameExample;

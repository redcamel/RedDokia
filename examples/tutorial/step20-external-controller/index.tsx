import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import type { RedDokiaController, RedDokiaWorkbenchProps } from 'reddokia';
import { step20LayoutSchema } from './layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

const toolbarBtnStyle: React.CSSProperties = {
  minHeight: 32,
  padding: '6px 12px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-panel-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer'
};

export function Step20ExternalControllerExample(
  props: Partial<RedDokiaWorkbenchProps> = {}
) {
  const [controller, setController] = React.useState<RedDokiaController | null>(null);
  const [activeGroupId, setActiveGroupId] = React.useState<string>('ext-center');
  const [isZen, setIsZen] = React.useState<boolean>(false);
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
          minHeight: 44,
          padding: '6px 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
          background: 'var(--rd-group-header-bg)',
          borderBottom: '1px solid var(--rd-border)',
          color: 'var(--rd-text-main)',
          flexShrink: 0
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              minHeight: 26,
              boxSizing: 'border-box',
              padding: '4px 10px',
              borderRadius: 999,
              border: '1px solid var(--rd-border)',
              background: 'var(--rd-panel-bg)',
              fontSize: 12,
              fontFamily: 'var(--rd-font-mono)',
              color: 'var(--rd-accent-teal)',
              fontWeight: 700,
              marginRight: 2
            }}
          >
            HOST TOOLBAR
          </span>
          <button type="button" onClick={() => controller?.focusAdjacentGroup('left')} style={toolbarBtnStyle}>
            ← Focus Left
          </button>
          <button type="button" onClick={() => controller?.focusAdjacentGroup('right')} style={toolbarBtnStyle}>
            Focus Right →
          </button>
          <button type="button" onClick={() => controller?.moveActiveViewToAdjacentGroup('right')} style={toolbarBtnStyle}>
            Move Tab Right ⇥
          </button>
          <button
            type="button"
            onClick={() => controller?.toggleMaximizeGroup()}
            style={{
              ...toolbarBtnStyle,
              borderColor: isZen ? 'var(--rd-accent)' : 'var(--rd-border)',
              background: isZen ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
              color: isZen ? '#ffffff' : 'var(--rd-text-main)'
            }}
          >
            {isZen ? 'Exit Zen Mode' : 'Zen Mode'}
          </button>
          <button type="button" onClick={() => controller?.resetLayout()} style={toolbarBtnStyle}>
            Reset
          </button>
        </div>
        <span style={{ fontSize: 13, fontWeight: 600, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-text-muted)' }}>
          activeGroup: <span style={{ color: 'var(--rd-accent-teal)' }}>{activeGroupId}</span>
        </span>
      </div>

      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokiaWorkbench
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...props}
          views={props.views ?? step20ViewsSchema}
          defaultLayout={props.defaultLayout ?? step20LayoutSchema}
          onReady={ctrl => {
            setController(ctrl);
            props.onReady?.(ctrl);
          }}
          onLayoutChange={state => {
            setActiveGroupId(state.activeGroupId);
            setIsZen(Boolean(state.maximizedGroupId));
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

export default Step20ExternalControllerExample;

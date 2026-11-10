import React, { useEffect, useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step04LayoutSchema } from './layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

const WIDTH_OPTIONS = ['100%', '860px', '720px'] as const;
type WidthOption = (typeof WIDTH_OPTIONS)[number];

const SHELL_STYLE: React.CSSProperties = {
  width: '100%',
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-shell-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'hidden',
};

const SIM_BAR_STYLE: React.CSSProperties = {
  minHeight: 40,
  padding: '6px 14px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  gap: 12,
  background: 'var(--rd-toolbar-bg)',
  borderBottom: '1px solid var(--rd-border)',
  fontSize: 13,
  flexShrink: 0,
};

const SIM_LABEL_STYLE: React.CSSProperties = {
  fontSize: 13,
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
};

const SIM_STRONG_STYLE: React.CSSProperties = {
  color: 'var(--rd-text-main)',
};

const SIM_BTN_GROUP_STYLE: React.CSSProperties = {
  display: 'flex',
  gap: 6,
};

const SIM_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
};

const SIM_BTN_ACTIVE_STYLE: React.CSSProperties = {
  ...SIM_BTN_STYLE,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
};

const STAGE_BASE_STYLE: React.CSSProperties = {
  flex: 1,
  minHeight: 0,
  maxWidth: '100%',
  margin: '0 auto',
  display: 'flex',
  transition: 'width 180ms ease',
};

const STAGE_STYLE_BY_WIDTH: Record<WidthOption, React.CSSProperties> = {
  '100%': {
    ...STAGE_BASE_STYLE,
    width: '100%',
  },
  '860px': {
    ...STAGE_BASE_STYLE,
    width: '860px',
    borderLeft: '1px dashed var(--rd-border)',
    borderRight: '1px dashed var(--rd-border)',
  },
  '720px': {
    ...STAGE_BASE_STYLE,
    width: '720px',
    borderLeft: '1px dashed var(--rd-border)',
    borderRight: '1px dashed var(--rd-border)',
  },
};

export function Step04ConstraintsFixedExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [containerWidth, setContainerWidth] = useState<WidthOption>('100%');
  const [themeId, setThemeId] = useState<string>(props.defaultThemeId ?? 'dark');

  useEffect(() => {
    if (props.defaultThemeId) setThemeId(props.defaultThemeId);
  }, [props.defaultThemeId]);

  return (
    <div data-reddokia-theme={themeId} style={SHELL_STYLE}>
      <div style={SIM_BAR_STYLE}>
        <span style={SIM_LABEL_STYLE}>
          Outer Container Width: <strong style={SIM_STRONG_STYLE}>{containerWidth}</strong>
        </span>
        <div style={SIM_BTN_GROUP_STYLE}>
          {WIDTH_OPTIONS.map(w => (
            <button
              key={w}
              type="button"
              onClick={() => setContainerWidth(w)}
              style={containerWidth === w ? SIM_BTN_ACTIVE_STYLE : SIM_BTN_STYLE}
            >
              {w}
            </button>
          ))}
        </div>
      </div>
      <div style={STAGE_STYLE_BY_WIDTH[containerWidth]}>
        <RedDokiaWorkbench
          views={step04ViewsSchema}
          defaultLayout={step04LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          {...props}
          onLayoutChange={state => {
            setThemeId(state.themeId);
            props.onLayoutChange?.(state);
          }}
        />
      </div>
    </div>
  );
}

export default Step04ConstraintsFixedExample;

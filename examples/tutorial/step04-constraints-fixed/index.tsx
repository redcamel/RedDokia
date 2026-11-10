import 'reddokia/style.css';
import React, { useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step04LayoutSchema } from './layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

const WIDTH_OPTIONS = ['100%', '860px', '720px'] as const;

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
  minHeight: 42,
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

const SIM_BTN_BASE_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
  whiteSpace: 'nowrap',
};

export function Step04ConstraintsFixedExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [containerWidth, setContainerWidth] = useState<string>('100%');
  const activeTheme = props.defaultThemeId ?? 'dark';

  return (
    <div data-reddokia-theme={activeTheme} style={SHELL_STYLE}>
      <div style={SIM_BAR_STYLE}>
        <span style={SIM_LABEL_STYLE}>
          Outer Container Width: <strong style={{ color: 'var(--rd-text-main)' }}>{containerWidth}</strong>
        </span>
        <div style={{ display: 'flex', gap: 6 }}>
          {WIDTH_OPTIONS.map((w) => {
            const active = containerWidth === w;
            return (
              <button
                key={w}
                type="button"
                onClick={() => setContainerWidth(w)}
                style={{
                  ...SIM_BTN_BASE_STYLE,
                  border: active ? '1px solid var(--rd-accent)' : '1px solid var(--rd-border)',
                  background: active ? 'var(--rd-accent)' : 'var(--rd-group-header-bg)',
                  color: active ? 'var(--rd-text-on-accent)' : 'var(--rd-text-main)',
                }}
              >
                {w}
              </button>
            );
          })}
        </div>
      </div>
      <div
        style={{
          flex: 1,
          minHeight: 0,
          width: containerWidth,
          maxWidth: '100%',
          margin: '0 auto',
          display: 'flex',
          borderLeft: containerWidth !== '100%' ? '1px dashed var(--rd-border)' : 'none',
          borderRight: containerWidth !== '100%' ? '1px dashed var(--rd-border)' : 'none',
          transition: 'width 180ms ease',
        }}
      >
        <RedDokiaWorkbench
          views={step04ViewsSchema}
          defaultLayout={step04LayoutSchema}
          showTopBar={false}
          showStatusBar={false}
          {...props}
        />
      </div>
    </div>
  );
}

export default Step04ConstraintsFixedExample;

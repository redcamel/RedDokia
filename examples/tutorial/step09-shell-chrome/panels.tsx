import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const SIDEBAR_BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: '14px',
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 10,
};

export const ChromeNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">
          SIDEBAR · {Math.round(width)} × {Math.round(height)}px
        </span>
      </div>
      <p style={SIDEBAR_BODY_STYLE}>
        Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
      </p>
    </div>
    <div>
      <button type="button" className="rd-panel-btn" onClick={() => controller.toggleLeftColumn()}>
        Hide Sidebar
      </button>
    </div>
  </div>
);

export const ChromeEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, layoutState, controller }) => {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div className="rd-panel-root rd-panel-root--between">
      <div>
        <div>
          <span className="rd-panel-badge rd-panel-badge--accent">CUSTOM SHELL CHROME SLOTS</span>
        </div>
        <h4 className="rd-panel-title rd-panel-title--spaced">
          RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p className="rd-panel-body">
          Inspect the custom <code className="rd-panel-inline-code">logoText=&quot;CS&quot;</code>, TopBar right actions, and StatusBar telemetry badge below.
        </p>
      </div>
      <div className="rd-panel-row">
        <button type="button" className="rd-panel-btn" onClick={() => controller.setTheme(nextTheme)}>
          Switch to {nextTheme} theme
        </button>
        <button type="button" className="rd-panel-btn" onClick={() => controller.setLocale(nextLocale)}>
          Locale: {controller.getLocale().toUpperCase()} → {nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  );
};

import React from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const SIDEBAR_BODY_STYLE: React.CSSProperties = {
  ...panelStyles.body,
  marginTop: 10,
};

export const ChromeNavPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>
          SIDEBAR · {Math.round(width)} × {Math.round(height)}px
        </span>
      </div>
      <p style={SIDEBAR_BODY_STYLE}>
        Connected to TopBar View menu, EdgeBar stripe, and StatusBar counters.
      </p>
    </div>
    <div>
      <button type="button" style={panelStyles.btn} onClick={() => controller.toggleLeftColumn()}>
        Hide Sidebar
      </button>
    </div>
  </div>
);

export const ChromeEditorPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, layoutState, controller }) => {
  const nextTheme = layoutState.themeId === 'dark' ? 'light' : 'dark';
  const nextLocale = controller.getLocale() === 'ko' ? 'en' : 'ko';

  return (
    <div style={panelStyles.rootBetween}>
      <div>
        <div>
          <span style={panelStyles.badgeAccent}>CUSTOM SHELL CHROME SLOTS</span>
        </div>
        <h4 style={panelStyles.titleSpaced}>
          RedDokia Cloud Studio ({Math.round(width)} × {Math.round(height)}px)
        </h4>
        <p style={panelStyles.body}>
          Inspect the custom <code style={panelStyles.inlineCode}>logoText=&quot;CS&quot;</code>, TopBar right actions, and StatusBar telemetry badge below.
        </p>
      </div>
      <div style={panelStyles.row}>
        <button type="button" style={panelStyles.btn} onClick={() => controller.setTheme(nextTheme)}>
          Switch to {nextTheme} theme
        </button>
        <button type="button" style={panelStyles.btn} onClick={() => controller.setLocale(nextLocale)}>
          Locale: {controller.getLocale().toUpperCase()} → {nextLocale.toUpperCase()}
        </button>
      </div>
    </div>
  );
};

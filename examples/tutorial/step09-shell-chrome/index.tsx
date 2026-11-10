import 'reddokia/style.css';
import React, { useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step09LayoutSchema } from './layoutSchema';
import { step09ViewsSchema } from './viewsSchema';

const TOP_ACTIONS_STYLE: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  marginRight: 6,
};

const ZEN_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  cursor: 'pointer',
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
};

const DEPLOY_BTN_STYLE: React.CSSProperties = {
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 7,
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums',
  cursor: 'pointer',
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent)',
};

const STATUS_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '2px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

export function Step09ShellChromeExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [deploys, setDeploys] = useState(1);

  return (
    <RedDokiaWorkbench
      views={step09ViewsSchema}
      defaultLayout={step09LayoutSchema}
      showTopBar={true}
      showStatusBar={true}
      title="RedDokia Cloud Studio"
      logoText="CS"
      renderTopBarRight={({ controller }) => (
        <div style={TOP_ACTIONS_STYLE}>
          <button
            type="button"
            onClick={() => controller.toggleMaximizeGroup('chrome-center')}
            style={ZEN_BTN_STYLE}
          >
            Zen
          </button>
          <button
            type="button"
            onClick={() => setDeploys((n) => n + 1)}
            style={DEPLOY_BTN_STYLE}
          >
            Deploy #{deploys}
          </button>
        </div>
      )}
      renderStatusBarRight={() => (
        <span style={STATUS_BADGE_STYLE}>
          FPS: 120 · Branch: main
        </span>
      )}
      {...props}
    />
  );
}

export default Step09ShellChromeExample;

import 'reddokia/style.css';
import React, { useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step09LayoutSchema } from './layoutSchema';
import { step09ViewsSchema } from './viewsSchema';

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
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 6 }}>
          <button
            type="button"
            onClick={() => controller.toggleMaximizeGroup('chrome-center')}
            style={{
              padding: '3px 9px',
              borderRadius: 5,
              fontSize: 11.5,
              border: '1px solid var(--rd-border)',
              background: 'var(--rd-group-header-bg)',
              color: 'var(--rd-text-main)',
            }}
          >
            Zen
          </button>
          <button
            type="button"
            onClick={() => setDeploys((n) => n + 1)}
            style={{
              padding: '3px 10px',
              borderRadius: 5,
              fontSize: 11.5,
              fontWeight: 600,
              border: '1px solid var(--rd-accent)',
              background: 'var(--rd-accent)',
              color: 'var(--rd-text-on-accent)',
            }}
          >
            Deploy #{deploys}
          </button>
        </div>
      )}
      renderStatusBarRight={() => (
        <span
          style={{
            padding: '1px 8px',
            borderRadius: 4,
            fontSize: 11,
            fontFamily: 'var(--rd-font-mono)',
            color: 'var(--rd-accent-teal)',
            background: 'var(--rd-group-header-bg)',
            border: '1px solid var(--rd-border)',
          }}
        >
          FPS: 120 · Branch: main
        </span>
      )}
      {...props}
    />
  );
}

export default Step09ShellChromeExample;

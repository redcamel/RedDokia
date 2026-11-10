import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step05LayoutSchema } from './layoutSchema';
import { step05ViewsSchema } from './viewsSchema';

export function Step05CenterStageExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step05ViewsSchema}
      defaultLayout={step05LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      renderEmptyCenter={({ controller }) => (
        <div
          style={{
            height: '100%',
            padding: 24,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            textAlign: 'center',
            background: 'var(--rd-editor-bg)',
            color: 'var(--rd-text-main)',
          }}
        >
          <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
            CENTER STAGE PROTECTED
          </div>
          <h3 style={{ margin: 0, fontSize: 16 }}>No Open Documents</h3>
          <p style={{ margin: 0, maxWidth: 360, fontSize: 12.5, color: 'var(--rd-text-muted)' }}>
            Even with zero tabs, <code>centerStage: true</code> preserves the workspace frame.
          </p>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              onClick={() => controller.openView('cs-doc-1', 'cs-main-stage')}
              style={{
                padding: '7px 14px',
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                background: 'var(--rd-accent)',
                color: 'var(--rd-text-on-accent)',
                border: '1px solid var(--rd-accent)',
              }}
            >
              Reopen SceneGraph.tsx
            </button>
            <button
              type="button"
              onClick={() => controller.resetLayout()}
              style={{
                padding: '7px 14px',
                borderRadius: 6,
                fontSize: 12,
                fontWeight: 600,
                background: 'var(--rd-group-header-bg)',
                color: 'var(--rd-text-main)',
                border: '1px solid var(--rd-border)',
              }}
            >
              Reset All
            </button>
          </div>
        </div>
      )}
      {...props}
    />
  );
}

export default Step05CenterStageExample;

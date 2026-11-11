import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const leftBtnPrimary: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-accent)',
  borderColor: 'var(--rd-accent)',
  color: 'var(--rd-text-on-accent, #ffffff)',
  border: '1px solid var(--rd-accent)',
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
};

const leftBtnSecondary: React.CSSProperties = {
  minHeight: '34px',
  padding: '8px 14px',
  borderRadius: '8px',
  fontSize: '13px',
  fontWeight: 600,
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
};

const paramsPreStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: '13px',
  lineHeight: 1.65,
  fontVariantNumeric: 'tabular-nums',
  margin: 0,
  overflow: 'auto'
};

export const DynSpawnerPanel: React.FC<RedDokiaViewRenderProps> = ({ controller, layoutState }) => {
  const [seq, setSeq] = useState(1);
  const runtimeCount = Object.keys(layoutState.runtimeViews ?? {}).length;

  const spawnTemplateInstance = () => {
    const n = seq;
    setSeq(n + 1);
    controller.openView(`dyn-inst-${n}`, {
      templateId: 'dyn-template',
      title: `Inspector #${n}`,
      badge: `P${n}`,
      renamable: true,
      targetGroupId: 'dyn-stage',
      params: { instanceId: n, mode: 'templateId', lod: n % 4 }
    });
  };

  const registerDynamicSchema = () => {
    const n = seq;
    setSeq(n + 1);
    controller.registerView(
      {
        id: `dyn-reg-${n}`,
        templateId: 'dyn-template',
        title: `Registered #${n}`,
        badge: 'REG',
        renamable: true,
        params: { instanceId: n, mode: 'registerView', sampleRate: 60 * n }
      },
      { open: true, targetGroupId: 'dyn-stage' }
    );
  };

  return (
    <div className="rd-panel-root">
      <div className="rd-panel-title rd-panel-title--teal">Step 21 · Dynamic Views</div>
      <div className="rd-panel-body">
        Spawn parameterized tabs from <code className="rd-panel-inline-code">templateId</code> or register runtime view schemas.
      </div>
      <button type="button" style={leftBtnPrimary} onClick={spawnTemplateInstance}>
        + openView(dyn-inst-{seq}, templateId)
      </button>
      <button type="button" style={leftBtnSecondary} onClick={registerDynamicSchema}>
        + registerView(dyn-reg-{seq})
      </button>
      <div className="rd-panel-mono-card">
        runtimeViews: <strong>{runtimeCount}</strong>
      </div>
    </div>
  );
};

export const DynTemplatePanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  params,
  controller
}) => (
  <div className="rd-panel-root">
    <div className="rd-panel-row-between">
      <div className="rd-panel-row">
        <strong className="rd-panel-subheading">{viewSpec?.title ?? viewId}</strong>
        <span className="rd-panel-badge">{viewId}</span>
      </div>
      <button
        type="button"
        className="rd-panel-btn"
        onClick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
      >
        Toggle Dirty ({viewSpec?.dirty ? 'ON' : 'OFF'})
      </button>
    </div>
    <pre style={paramsPreStyle}>
      {JSON.stringify(params ?? {}, null, 2)}
    </pre>
  </div>
);

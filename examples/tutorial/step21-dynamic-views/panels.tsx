import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10,
  overflow: 'auto',
  fontSize: 13
};

const cardStyle: React.CSSProperties = {
  padding: 10,
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)'
};

const btnPrimary: React.CSSProperties = {
  padding: '7px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: '#ffffff',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 12,
  textAlign: 'left'
};

const btnSecondary: React.CSSProperties = {
  padding: '7px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 12,
  textAlign: 'left'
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
    <div style={rootStyle}>
      <div style={{ fontWeight: 700, color: 'var(--rd-accent-teal)' }}>Step 21 · Dynamic Views</div>
      <div style={{ color: 'var(--rd-text-muted)', lineHeight: 1.45, fontSize: 12 }}>
        Spawn parameterized tabs from <code>templateId</code> or register runtime view schemas.
      </div>
      <button type="button" style={btnPrimary} onClick={spawnTemplateInstance}>
        + openView(dyn-inst-{seq}, templateId)
      </button>
      <button type="button" style={btnSecondary} onClick={registerDynamicSchema}>
        + registerView(dyn-reg-{seq})
      </button>
      <div style={{ ...cardStyle, fontFamily: 'var(--rd-font-mono)', fontSize: 11 }}>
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
  <div style={rootStyle}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        <strong style={{ fontSize: 14 }}>{viewSpec?.title ?? viewId}</strong>
        <span style={{ marginLeft: 8, color: 'var(--rd-text-muted)', fontFamily: 'var(--rd-font-mono)', fontSize: 12 }}>
          ({viewId})
        </span>
      </div>
      <button
        type="button"
        style={btnSecondary}
        onClick={() => controller.setViewDirty(viewId, !viewSpec?.dirty)}
      >
        Toggle Dirty ({viewSpec?.dirty ? 'ON' : 'OFF'})
      </button>
    </div>
    <pre
      style={{
        ...cardStyle,
        margin: 0,
        fontFamily: 'var(--rd-font-mono)',
        fontSize: 12,
        overflow: 'auto'
      }}
    >
      {JSON.stringify(params ?? {}, null, 2)}
    </pre>
  </div>
);

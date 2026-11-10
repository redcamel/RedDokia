import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 18,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 14,
  overflow: 'auto',
  fontSize: 14,
  lineHeight: 1.6
};

const titleStyle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-accent-teal)'
};

const subHeadingStyle: React.CSSProperties = {
  fontSize: 16,
  fontWeight: 600,
  lineHeight: 1.4,
  color: 'var(--rd-text-main)'
};

const bodyStyle: React.CSSProperties = {
  color: 'var(--rd-text-muted)',
  fontSize: 14,
  lineHeight: 1.6
};

const inlineCodeStyle: React.CSSProperties = {
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 13,
  padding: '2px 6px',
  borderRadius: 5,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)'
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)'
};

const badgeChipStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  color: 'var(--rd-text-muted)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12,
  fontWeight: 600
};

const btnPrimary: React.CSSProperties = {
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-accent)',
  background: 'var(--rd-accent)',
  color: '#ffffff',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 13.5,
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
};

const btnSecondary: React.CSSProperties = {
  minHeight: 35,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  cursor: 'pointer',
  fontWeight: 600,
  fontSize: 13.5,
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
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
      <div style={titleStyle}>Step 21 · Dynamic Views</div>
      <div style={bodyStyle}>
        Spawn parameterized tabs from <code style={inlineCodeStyle}>templateId</code> or register runtime view schemas.
      </div>
      <button type="button" style={btnPrimary} onClick={spawnTemplateInstance}>
        + openView(dyn-inst-{seq}, templateId)
      </button>
      <button type="button" style={btnSecondary} onClick={registerDynamicSchema}>
        + registerView(dyn-reg-{seq})
      </button>
      <div
        style={{
          ...cardStyle,
          fontFamily: 'var(--rd-font-mono)',
          fontSize: 13,
          lineHeight: 1.65,
          fontVariantNumeric: 'tabular-nums'
        }}
      >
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
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <strong style={subHeadingStyle}>{viewSpec?.title ?? viewId}</strong>
        <span style={badgeChipStyle}>{viewId}</span>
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
        fontSize: 13,
        lineHeight: 1.65,
        fontVariantNumeric: 'tabular-nums',
        overflow: 'auto'
      }}
    >
      {JSON.stringify(params ?? {}, null, 2)}
    </pre>
  </div>
);

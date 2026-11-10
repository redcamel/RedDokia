import React, { useState } from 'react';
import type { RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const leftBtnPrimary: React.CSSProperties = {
  ...panelStyles.btnPrimary,
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
};

const leftBtnSecondary: React.CSSProperties = {
  ...panelStyles.btn,
  textAlign: 'left',
  fontVariantNumeric: 'tabular-nums'
};

const paramsPreStyle: React.CSSProperties = {
  ...panelStyles.monoCard,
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
    <div style={panelStyles.root}>
      <div style={panelStyles.titleTeal}>Step 21 · Dynamic Views</div>
      <div style={panelStyles.body}>
        Spawn parameterized tabs from <code style={panelStyles.inlineCode}>templateId</code> or register runtime view schemas.
      </div>
      <button type="button" style={leftBtnPrimary} onClick={spawnTemplateInstance}>
        + openView(dyn-inst-{seq}, templateId)
      </button>
      <button type="button" style={leftBtnSecondary} onClick={registerDynamicSchema}>
        + registerView(dyn-reg-{seq})
      </button>
      <div style={panelStyles.monoCard}>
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
  <div style={panelStyles.root}>
    <div style={panelStyles.rowBetween}>
      <div style={panelStyles.row}>
        <strong style={panelStyles.subHeading}>{viewSpec?.title ?? viewId}</strong>
        <span style={panelStyles.badge}>{viewId}</span>
      </div>
      <button
        type="button"
        style={panelStyles.btn}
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

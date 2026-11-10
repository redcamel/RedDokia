import 'reddokia/style.css';
import React, { useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step25LayoutSchema } from './layoutSchema';
import { step25ViewsSchema } from './viewsSchema';

const rootStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420,
  display: 'flex',
  flexDirection: 'column',
  background: 'var(--rd-editor-bg)'
};

const barStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 10,
  padding: '8px 14px',
  background: 'var(--rd-group-header-bg)',
  borderBottom: '1px solid var(--rd-border)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  flexWrap: 'wrap'
};

const chipBtn = (active: boolean): React.CSSProperties => ({
  minHeight: 30,
  padding: '5px 12px',
  borderRadius: 8,
  border: `1px solid ${active ? 'var(--rd-accent)' : 'var(--rd-border)'}`,
  background: active ? 'var(--rd-accent)' : 'var(--rd-panel-bg)',
  color: active ? '#ffffff' : 'var(--rd-text-main)',
  cursor: 'pointer',
  fontSize: 13,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums'
});

export function Step25AutoPersistenceExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [schemaVer, setSchemaVer] = useState<'v1' | 'v2'>('v1');
  const [mountSeq, setMountSeq] = useState(1);
  const { storageKey, storageVersion, ...restProps } = props;

  return (
    <div style={rootStyle}>
      <div style={barStyle}>
        <strong style={{ fontFamily: 'var(--rd-font-mono)', fontSize: 13 }}>storageVersion:</strong>
        <button type="button" style={chipBtn(schemaVer === 'v1')} onClick={() => setSchemaVer('v1')}>
          v1
        </button>
        <button type="button" style={chipBtn(schemaVer === 'v2')} onClick={() => setSchemaVer('v2')}>
          v2
        </button>
        <button type="button" style={chipBtn(false)} onClick={() => setMountSeq(s => s + 1)}>
          Remount (Simulate Page Reload #{mountSeq})
        </button>
      </div>
      <div style={{ flex: 1, minHeight: 0 }}>
        <RedDokiaWorkbench
          key={`${schemaVer}-${mountSeq}`}
          views={step25ViewsSchema}
          defaultLayout={step25LayoutSchema}
          storageKey={storageKey ?? 'reddokia-tutorial-step25'}
          storageVersion={storageVersion ?? schemaVer}
          showTopBar={false}
          showStatusBar={false}
          showEdgeBars={false}
          {...restProps}
        />
      </div>
    </div>
  );
}

export default Step25AutoPersistenceExample;

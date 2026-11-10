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
  background: 'var(--rd-shell-bg, #111317)'
};

const barStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: 8,
  padding: '6px 10px',
  background: 'var(--rd-toolbar-bg, #1a1c21)',
  borderBottom: '1px solid var(--rd-border, #333741)',
  color: 'var(--rd-text-main, #e2e8f0)',
  fontSize: 12,
  flexWrap: 'wrap'
};

const chipBtn = (active: boolean): React.CSSProperties => ({
  padding: '4px 9px',
  borderRadius: 5,
  border: `1px solid ${active ? 'var(--rd-accent, #3b82f6)' : 'var(--rd-border, #333741)'}`,
  background: active ? 'var(--rd-accent, #3b82f6)' : 'var(--rd-group-header-bg, #23262d)',
  color: active ? '#ffffff' : 'var(--rd-text-main, #e2e8f0)',
  cursor: 'pointer',
  fontSize: 12,
  fontWeight: 600
});

export function Step25AutoPersistenceExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [schemaVer, setSchemaVer] = useState<'v1' | 'v2'>('v1');
  const [mountSeq, setMountSeq] = useState(1);
  const { storageKey, storageVersion, ...restProps } = props;

  return (
    <div style={rootStyle}>
      <div style={barStyle}>
        <strong style={{ fontFamily: 'var(--rd-font-mono, monospace)' }}>storageVersion:</strong>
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

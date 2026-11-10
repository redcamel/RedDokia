import 'reddokia/style.css';
import React, { useState } from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step28LayoutSchema } from './layoutSchema';
import { step28ViewsSchema } from './viewsSchema';

const outerStyle: React.CSSProperties = {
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

const readoutBadgeStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  fontFamily: 'var(--rd-font-mono)',
  fontSize: 12.5,
  fontWeight: 600,
  fontVariantNumeric: 'tabular-nums'
};

export function Step28ResponsiveCollapseExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const [simWidth, setSimWidth] = useState<number | null>(null);

  return (
    <div style={outerStyle}>
      <div style={barStyle}>
        <button type="button" style={chipBtn(simWidth === null)} onClick={() => setSimWidth(null)}>
          Full 100%
        </button>
        <button type="button" style={chipBtn(simWidth === 840)} onClick={() => setSimWidth(840)}>
          840px (&lt;920 Hide Right)
        </button>
        <button type="button" style={chipBtn(simWidth === 620)} onClick={() => setSimWidth(620)}>
          620px (&lt;680 Hide Left+Right)
        </button>
        <input
          type="range"
          min={520}
          max={1200}
          value={simWidth ?? 1040}
          onChange={e => setSimWidth(Number(e.target.value))}
          style={{ width: 140, cursor: 'pointer' }}
        />
        <span style={readoutBadgeStyle}>
          {simWidth === null ? '100%' : `${simWidth}px`}
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            width: simWidth === null ? '100%' : simWidth,
            maxWidth: '100%',
            height: '100%',
            borderLeft: simWidth ? '1px dashed var(--rd-border)' : undefined,
            borderRight: simWidth ? '1px dashed var(--rd-border)' : undefined
          }}
        >
          <RedDokiaWorkbench
            views={step28ViewsSchema}
            defaultLayout={step28LayoutSchema}
            responsiveCollapse
            showTopBar={false}
            showStatusBar={false}
            {...props}
          />
        </div>
      </div>
    </div>
  );
}

export default Step28ResponsiveCollapseExample;

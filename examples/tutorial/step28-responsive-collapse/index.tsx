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
  padding: '4px 8px',
  borderRadius: 5,
  border: `1px solid ${active ? 'var(--rd-accent, #3b82f6)' : 'var(--rd-border, #333741)'}`,
  background: active ? 'var(--rd-accent, #3b82f6)' : 'var(--rd-group-header-bg, #23262d)',
  color: active ? '#ffffff' : 'var(--rd-text-main, #e2e8f0)',
  cursor: 'pointer',
  fontSize: 11,
  fontWeight: 600
});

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
          style={{ width: 120 }}
        />
        <span style={{ fontFamily: 'var(--rd-font-mono, monospace)', fontSize: 11 }}>
          {simWidth === null ? '100%' : `${simWidth}px`}
        </span>
      </div>
      <div style={{ flex: 1, minHeight: 0, overflow: 'auto', display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            width: simWidth === null ? '100%' : simWidth,
            maxWidth: '100%',
            height: '100%',
            borderLeft: simWidth ? '1px dashed var(--rd-border, #333741)' : undefined,
            borderRight: simWidth ? '1px dashed var(--rd-border, #333741)' : undefined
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

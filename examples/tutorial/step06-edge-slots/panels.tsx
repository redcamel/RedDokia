import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';

const CELL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 14,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 8,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const BTN_STYLE: React.CSSProperties = {
  padding: '4px 9px',
  borderRadius: 6,
  fontSize: 11,
  fontFamily: 'var(--rd-font-mono)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

const SLOTS: EdgeSlot[] = ['left-top', 'left-bottom', 'bottom', 'right-top', 'right-bottom'];

const SlotCard: React.FC<RedDokiaViewRenderProps & { slot: EdgeSlot }> = ({ slot, width, height, controller }) => (
  <div style={CELL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent-teal)' }}>
        edgeSlot: &apos;{slot}&apos;
      </div>
      <div style={{ marginTop: 4, fontSize: 14, fontWeight: 700, fontFamily: 'var(--rd-font-mono)' }}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div>
      <button type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlot(slot)}>
        Collapse {slot}
      </button>
    </div>
  </div>
);

export const EdgeExplorerPanel: React.FC<RedDokiaViewRenderProps> = (p) => <SlotCard {...p} slot="left-top" />;
export const EdgeOutlinePanel: React.FC<RedDokiaViewRenderProps> = (p) => <SlotCard {...p} slot="left-bottom" />;
export const EdgeTerminalPanel: React.FC<RedDokiaViewRenderProps> = (p) => <SlotCard {...p} slot="bottom" />;
export const EdgePropsPanel: React.FC<RedDokiaViewRenderProps> = (p) => <SlotCard {...p} slot="right-top" />;
export const EdgeLayersPanel: React.FC<RedDokiaViewRenderProps> = (p) => <SlotCard {...p} slot="right-bottom" />;

export const EdgeCanvasPanel: React.FC<RedDokiaViewRenderProps> = ({ width, height, controller }) => (
  <div style={CELL_STYLE}>
    <div>
      <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-accent)' }}>
        5-SLOT PERIPHERAL IDE SHELL
      </div>
      <h4 style={{ margin: '6px 0 4px', fontSize: 15 }}>
        Center Canvas ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={{ margin: 0, fontSize: 12, color: 'var(--rd-text-muted)' }}>
        Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
      </p>
    </div>
    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {SLOTS.map((slot) => (
        <button key={slot} type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlot(slot)}>
          {slot}
        </button>
      ))}
    </div>
  </div>
);

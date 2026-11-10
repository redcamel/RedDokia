import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';

const CELL_STYLE: React.CSSProperties = {
  height: '100%',
  padding: 18,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
  gap: 14,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  overflow: 'auto',
};

const SLOT_BADGE_STYLE: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  minHeight: 26,
  padding: '4px 10px',
  borderRadius: 6,
  fontSize: 12,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  color: 'var(--rd-accent-teal)',
  background: 'var(--rd-group-header-bg)',
  border: '1px solid var(--rd-border)',
};

const CANVAS_BADGE_STYLE: React.CSSProperties = {
  ...SLOT_BADGE_STYLE,
  color: 'var(--rd-accent)',
};

const SLOT_BOUNDS_STYLE: React.CSSProperties = {
  marginTop: 8,
  fontSize: 18,
  fontWeight: 700,
  fontFamily: 'var(--rd-font-mono)',
  fontVariantNumeric: 'tabular-nums',
};

const CANVAS_TITLE_STYLE: React.CSSProperties = {
  margin: '10px 0 6px',
  fontSize: 18,
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  fontVariantNumeric: 'tabular-nums',
};

const BODY_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: 14,
  lineHeight: 1.6,
  color: 'var(--rd-text-muted)',
};

const BTN_STYLE: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  fontSize: 13,
  fontWeight: 600,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  border: '1px solid var(--rd-border)',
};

const SLOTS: EdgeSlot[] = ['left-top', 'left-bottom', 'bottom', 'right-top', 'right-bottom'];

const SlotCard: React.FC<RedDokiaViewRenderProps & { slot: EdgeSlot }> = ({ slot, width, height, controller }) => (
  <div style={CELL_STYLE}>
    <div>
      <div>
        <span style={SLOT_BADGE_STYLE}>edgeSlot: &apos;{slot}&apos;</span>
      </div>
      <div style={SLOT_BOUNDS_STYLE}>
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
      <div>
        <span style={CANVAS_BADGE_STYLE}>5-SLOT PERIPHERAL IDE SHELL</span>
      </div>
      <h4 style={CANVAS_TITLE_STYLE}>
        Center Canvas ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={BODY_STYLE}>
        Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
      </p>
    </div>
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {SLOTS.map((slot) => (
        <button key={slot} type="button" style={BTN_STYLE} onClick={() => controller.toggleEdgeSlot(slot)}>
          {slot}
        </button>
      ))}
    </div>
  </div>
);

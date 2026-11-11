import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia/react';
import '../panelStyles.css';

const SLOT_BOUNDS_STYLE: React.CSSProperties = {
  margin: 0,
  fontSize: '18px',
  fontWeight: 700,
  letterSpacing: '-0.015em',
  lineHeight: 1.35,
  color: 'var(--rd-text-main)',
  fontVariantNumeric: 'tabular-nums',
  marginTop: 8,
  fontFamily: 'var(--rd-font-mono)',
};

const SLOTS: EdgeSlot[] = ['left-top', 'left-bottom', 'bottom', 'right-top', 'right-bottom'];

const SlotCard: React.FC<RedDokiaViewRenderProps & { slot: EdgeSlot }> = ({ slot, width, height, controller }) => (
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--teal">edgeSlot: &apos;{slot}&apos;</span>
      </div>
      <div style={SLOT_BOUNDS_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div>
      <button type="button" className="rd-panel-btn rd-panel-btn--mono" onClick={() => controller.toggleEdgeSlot(slot)}>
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
  <div className="rd-panel-root rd-panel-root--between">
    <div>
      <div>
        <span className="rd-panel-badge rd-panel-badge--accent">5-SLOT PERIPHERAL IDE SHELL</span>
      </div>
      <h4 className="rd-panel-title rd-panel-title--spaced">
        Center Canvas ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p className="rd-panel-body">
        Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
      </p>
    </div>
    <div className="rd-panel-row">
      {SLOTS.map((slot) => (
        <button key={slot} type="button" className="rd-panel-btn rd-panel-btn--mono" onClick={() => controller.toggleEdgeSlot(slot)}>
          {slot}
        </button>
      ))}
    </div>
  </div>
);

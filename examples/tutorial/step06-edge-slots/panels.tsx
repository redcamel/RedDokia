import React from 'react';
import type { EdgeSlot, RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const SLOT_BOUNDS_STYLE: React.CSSProperties = {
  ...panelStyles.title,
  marginTop: 8,
  fontFamily: 'var(--rd-font-mono)',
};

const SLOTS: EdgeSlot[] = ['left-top', 'left-bottom', 'bottom', 'right-top', 'right-bottom'];

const SlotCard: React.FC<RedDokiaViewRenderProps & { slot: EdgeSlot }> = ({ slot, width, height, controller }) => (
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeTeal}>edgeSlot: &apos;{slot}&apos;</span>
      </div>
      <div style={SLOT_BOUNDS_STYLE}>
        {Math.round(width)} × {Math.round(height)}px
      </div>
    </div>
    <div>
      <button type="button" style={panelStyles.btnMono} onClick={() => controller.toggleEdgeSlot(slot)}>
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
  <div style={panelStyles.rootBetween}>
    <div>
      <div>
        <span style={panelStyles.badgeAccent}>5-SLOT PERIPHERAL IDE SHELL</span>
      </div>
      <h4 style={panelStyles.titleSpaced}>
        Center Canvas ({Math.round(width)} × {Math.round(height)}px)
      </h4>
      <p style={panelStyles.body}>
        Click EdgeBar rail icons on the left/right stripes or toggle any slot below:
      </p>
    </div>
    <div style={panelStyles.row}>
      {SLOTS.map((slot) => (
        <button key={slot} type="button" style={panelStyles.btnMono} onClick={() => controller.toggleEdgeSlot(slot)}>
          {slot}
        </button>
      ))}
    </div>
  </div>
);

import React from 'react';
import type { DockZone, RedDokiaViewRenderProps } from 'reddokia';

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

const btnStyle: React.CSSProperties = {
  padding: '5px 10px',
  borderRadius: 6,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 12,
  fontFamily: 'var(--rd-font-mono)',
  cursor: 'pointer'
};

export const CompassDockingPanel: React.FC<RedDokiaViewRenderProps> = ({
  viewId,
  viewSpec,
  groupId,
  width,
  height,
  layoutState,
  controller
}) => {
  const accent = (viewSpec?.params?.accent as string) || 'var(--rd-accent)';
  const badgeText = (viewSpec?.params?.badgeText as string) || 'PANEL';

  const siblingGroupId = React.useMemo(() => {
    const stack = [...layoutState.rootGrid.children];
    while (stack.length > 0) {
      const node = stack.shift()!;
      if (node.type === 'group' && node.id !== groupId) return node.id;
      if (node.type === 'split') stack.push(...node.children);
    }
    return null;
  }, [layoutState.rootGrid, groupId]);

  return (
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        padding: 16,
        background: 'var(--rd-editor-bg)',
        color: 'var(--rd-text-main)',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        overflow: 'auto'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span
          style={{
            padding: '2px 8px',
            borderRadius: 999,
            border: `1px solid ${accent}`,
            color: accent,
            fontSize: 11,
            fontFamily: 'var(--rd-font-mono)',
            fontWeight: 600
          }}
        >
          {badgeText}
        </span>
        <span style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-text-muted)' }}>
          {groupId ?? 'floating'} · {Math.round(width)}×{Math.round(height)}px
        </span>
      </div>

      <div>
        <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 4 }}>{viewSpec?.title ?? viewId}</div>
        <div style={{ fontSize: 12.5, color: 'var(--rd-text-muted)', lineHeight: 1.5 }}>
          Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
        </div>
      </div>

      <div
        style={{
          padding: 12,
          borderRadius: 8,
          background: 'var(--rd-panel-bg)',
          border: '1px solid var(--rd-border)',
          display: 'flex',
          flexDirection: 'column',
          gap: 8
        }}
      >
        <div style={{ fontSize: 11, fontFamily: 'var(--rd-font-mono)', color: 'var(--rd-text-muted)' }}>
          PROGRAMMATIC COMPASS DOCK ({siblingGroupId ?? 'same group'})
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {ZONES.map(zone => (
            <button
              key={zone}
              type="button"
              disabled={!siblingGroupId}
              onClick={() => siblingGroupId && controller.dockViewToGroup(viewId, siblingGroupId, zone)}
              style={{ ...btnStyle, opacity: siblingGroupId ? 1 : 0.5 }}
            >
              {zone.toUpperCase()}
            </button>
          ))}
          <button type="button" onClick={() => controller.dockViewToRootEdge(viewId, 'bottom')} style={btnStyle}>
            ROOT BOTTOM
          </button>
          <button type="button" onClick={() => controller.resetLayout()} style={{ ...btnStyle, color: 'var(--rd-accent-teal)' }}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

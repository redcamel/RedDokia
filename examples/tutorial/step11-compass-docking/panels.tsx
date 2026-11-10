import React from 'react';
import type { DockZone, RedDokiaViewRenderProps } from 'reddokia';

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

const rootStyle: React.CSSProperties = {
  height: '100%',
  boxSizing: 'border-box',
  padding: 20,
  background: 'var(--rd-editor-bg)',
  color: 'var(--rd-text-main)',
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
  overflow: 'auto'
};

const cardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: 10,
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: 10
};

const btnStyle: React.CSSProperties = {
  minHeight: 34,
  padding: '8px 14px',
  borderRadius: 8,
  border: '1px solid var(--rd-border)',
  background: 'var(--rd-group-header-bg)',
  color: 'var(--rd-text-main)',
  fontSize: 13,
  fontWeight: 600,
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
    <div style={rootStyle}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
        <span
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            minHeight: 26,
            boxSizing: 'border-box',
            padding: '4px 10px',
            borderRadius: 999,
            border: `1px solid ${accent}`,
            color: accent,
            fontSize: 12,
            fontFamily: 'var(--rd-font-mono)',
            fontWeight: 600
          }}
        >
          {badgeText}
        </span>
        <span
          style={{
            fontSize: 13,
            fontFamily: 'var(--rd-font-mono)',
            fontVariantNumeric: 'tabular-nums',
            color: 'var(--rd-text-muted)'
          }}
        >
          {groupId ?? 'floating'} · {Math.round(width)}×{Math.round(height)}px
        </span>
      </div>

      <div>
        <div
          style={{
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '-0.015em',
            lineHeight: 1.35,
            marginBottom: 6
          }}
        >
          {viewSpec?.title ?? viewId}
        </div>
        <div style={{ fontSize: 14, color: 'var(--rd-text-muted)', lineHeight: 1.6 }}>
          Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
        </div>
      </div>

      <div style={cardStyle}>
        <div
          style={{
            fontSize: 12,
            fontWeight: 600,
            fontFamily: 'var(--rd-font-mono)',
            color: 'var(--rd-text-muted)'
          }}
        >
          PROGRAMMATIC COMPASS DOCK ({siblingGroupId ?? 'same group'})
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {ZONES.map(zone => (
            <button
              key={zone}
              type="button"
              disabled={!siblingGroupId}
              onClick={() => siblingGroupId && controller.dockViewToGroup(viewId, siblingGroupId, zone)}
              style={{
                ...btnStyle,
                opacity: siblingGroupId ? 1 : 0.5,
                cursor: siblingGroupId ? 'pointer' : 'not-allowed'
              }}
            >
              {zone.toUpperCase()}
            </button>
          ))}
          <button type="button" onClick={() => controller.dockViewToRootEdge(viewId, 'bottom')} style={btnStyle}>
            ROOT BOTTOM
          </button>
          <button
            type="button"
            onClick={() => controller.resetLayout()}
            style={{ ...btnStyle, color: 'var(--rd-accent-teal)' }}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

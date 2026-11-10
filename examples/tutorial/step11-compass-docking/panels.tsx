import React from 'react';
import type { DockZone, RedDokiaViewRenderProps } from 'reddokia';
import { panelStyles } from '../../components/panelStyles';

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

const dockCardStyle: React.CSSProperties = {
  ...panelStyles.card,
  ...panelStyles.col
};

const zoneBtnDisabledStyle: React.CSSProperties = {
  ...panelStyles.btnMono,
  opacity: 0.5,
  cursor: 'not-allowed'
};

const resetBtnStyle: React.CSSProperties = {
  ...panelStyles.btnMono,
  color: 'var(--rd-accent-teal)'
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

  const badgePillStyle = React.useMemo<React.CSSProperties>(
    () => ({
      ...panelStyles.pill,
      border: `1px solid ${accent}`,
      color: accent
    }),
    [accent]
  );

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
    <div style={panelStyles.root}>
      <div style={panelStyles.rowBetween}>
        <span style={badgePillStyle}>{badgeText}</span>
        <span style={panelStyles.monoMeta}>
          {groupId ?? 'floating'} · {Math.round(width)}×{Math.round(height)}px
        </span>
      </div>

      <div style={panelStyles.col}>
        <div style={panelStyles.title}>{viewSpec?.title ?? viewId}</div>
        <div style={panelStyles.body}>
          Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
        </div>
      </div>

      <div style={dockCardStyle}>
        <div style={panelStyles.monoMeta}>
          PROGRAMMATIC COMPASS DOCK ({siblingGroupId ?? 'same group'})
        </div>
        <div style={panelStyles.row}>
          {ZONES.map(zone => (
            <button
              key={zone}
              type="button"
              disabled={!siblingGroupId}
              onClick={() => siblingGroupId && controller.dockViewToGroup(viewId, siblingGroupId, zone)}
              style={siblingGroupId ? panelStyles.btnMono : zoneBtnDisabledStyle}
            >
              {zone.toUpperCase()}
            </button>
          ))}
          <button type="button" onClick={() => controller.dockViewToRootEdge(viewId, 'bottom')} style={panelStyles.btnMono}>
            ROOT BOTTOM
          </button>
          <button type="button" onClick={() => controller.resetLayout()} style={resetBtnStyle}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
};

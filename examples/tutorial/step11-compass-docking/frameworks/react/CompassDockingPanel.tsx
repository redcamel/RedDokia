import React from 'react';
import type { DockZone, RedDokiaViewRenderProps } from 'reddokia';
import '../../../panelStyles.css';

const ZONES: DockZone[] = ['left', 'top', 'center', 'bottom', 'right'];

const dockCardStyle: React.CSSProperties = {
  padding: '14px 16px',
  borderRadius: '10px',
  background: 'var(--rd-panel-bg)',
  border: '1px solid var(--rd-border)',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const zoneBtnDisabledStyle: React.CSSProperties = {
  opacity: 0.5,
  cursor: 'not-allowed',
};

const resetBtnStyle: React.CSSProperties = {
  color: 'var(--rd-accent-teal)',
};

/**
 * [EN] Interactive Compass Docking panel demonstrating 5-zone group docking and Root-Edge splitting.
 * [KO] 5-Zone 그룹 도킹 및 루트 외곽(Root-Edge) 분할을 시연하는 인터랙티브 나침반 도킹 패널입니다.
 */
export default function CompassDockingPanel({
  viewId,
  viewSpec,
  groupId,
  width,
  height,
  layoutState,
  controller,
}: RedDokiaViewRenderProps) {
  const accent = (viewSpec?.params?.accent as string) || 'var(--rd-accent)';
  const badgeText = (viewSpec?.params?.badgeText as string) || 'PANEL';

  const badgePillStyle = React.useMemo<React.CSSProperties>(
    () => ({
      border: `1px solid ${accent}`,
      color: accent,
    }),
    [accent]
  );

  // [EN] Locate another group in the grid tree to use as the programmatic compass dock target
  // [KO] 프로그래밍 방식의 나침반 도킹 대상으로 사용할 다른 탭 그룹 ID를 그리드 트리에서 탐색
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
    <div className="rd-panel-root">
      <div className="rd-panel-row-between">
        <span className="rd-panel-pill" style={badgePillStyle}>
          {badgeText}
        </span>
        <span className="rd-panel-mono-meta">
          {groupId ?? 'floating'} · {Math.round(width)}×{Math.round(height)}px
        </span>
      </div>

      <div className="rd-panel-col">
        <div className="rd-panel-title">{viewSpec?.title ?? viewId}</div>
        <div className="rd-panel-body">
          Drag any tab over a panel to reveal the 5-Zone Compass Overlay, or drag near outer borders for Root-Edge splits.
        </div>
      </div>

      <div style={dockCardStyle}>
        <div className="rd-panel-mono-meta">
          PROGRAMMATIC COMPASS DOCK ({siblingGroupId ?? 'same group'})
        </div>
        <div className="rd-panel-row">
          {/*
            [EN] Trigger 5-zone docking ('left' | 'top' | 'center' | 'bottom' | 'right') into the sibling group
            [KO] 인접 그룹의 5개 나침반 영역('left' | 'top' | 'center' | 'bottom' | 'right')으로 즉시 도킹
          */}
          {ZONES.map(zone => (
            <button
              key={zone}
              type="button"
              disabled={!siblingGroupId}
              onClick={() =>
                siblingGroupId &&
                controller.dockViewToGroup(viewId, siblingGroupId, zone)
              }
              className="rd-panel-btn rd-panel-btn--mono"
              style={siblingGroupId ? undefined : zoneBtnDisabledStyle}
            >
              {zone.toUpperCase()}
            </button>
          ))}
          <button
            type="button"
            onClick={() => controller.dockViewToRootEdge(viewId, 'bottom')}
            className="rd-panel-btn rd-panel-btn--mono"
          >
            ROOT BOTTOM
          </button>
          <button
            type="button"
            onClick={() => controller.resetLayout()}
            className="rd-panel-btn rd-panel-btn--mono"
            style={resetBtnStyle}
          >
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

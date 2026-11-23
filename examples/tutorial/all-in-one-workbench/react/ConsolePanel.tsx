import type { RedDokiaViewRenderProps } from 'reddokia/react';

export default function ConsolePanel({
  width,
  height,
  layoutState,
}: RedDokiaViewRenderProps) {
  const floatingCount = layoutState.floatingGroups?.length || 0;
  return (
    <div style={{ padding: '8px 12px', fontFamily: 'monospace', fontSize: 12, opacity: 0.85 }}>
      <div>[ready] theme={layoutState.themeId} · activeGroup={layoutState.activeGroupId} · floating={floatingCount}</div>
      <div>[viewport] console={Math.round(width)}×{Math.round(height)}px · drag OS files onto grid to dock</div>
    </div>
  );
}

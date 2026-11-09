import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step22LayoutSchema } from './layoutSchema';
import { notifyResizeTelemetry } from './panels';
import { step22ViewsSchema } from './viewsSchema';

export function Step22ResizeSnapshotExample() {
  return (
    <RedDokiaWorkbench
      views={step22ViewsSchema}
      defaultLayout={step22LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
      onViewResize={payload => {
        notifyResizeTelemetry(payload.viewId, payload.width, payload.height);
      }}
    />
  );
}

export default Step22ResizeSnapshotExample;

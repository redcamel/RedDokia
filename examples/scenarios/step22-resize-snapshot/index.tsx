import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step22Layout } from './layout';
import { notifyResizeTelemetry } from './panels';
import { step22Views } from './views';

export function Step22ResizeSnapshotExample() {
  return (
    <RedDokiaWorkbench
      views={step22Views}
      defaultLayout={step22Layout}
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

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step10Layout } from './layout';
import { step10Views } from './views';

export function Step10MultiMonitorPopoutExample() {
  return (
    <RedDokiaWorkbench
      views={step10Views}
      defaultLayout={step10Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step10MultiMonitorPopoutExample;

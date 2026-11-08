import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step07Layout } from './layout';
import { step07Views } from './views';

export function Step07CompassDockingExample() {
  return (
    <RedDokiaWorkbench
      views={step07Views}
      defaultLayout={step07Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step07CompassDockingExample;

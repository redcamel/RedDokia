import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step03Layout } from './layout';
import { step03Views } from './views';

export function Step03CenterStageInvarianceExample() {
  return (
    <RedDokiaWorkbench
      views={step03Views}
      defaultLayout={step03Layout}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step03CenterStageInvarianceExample;

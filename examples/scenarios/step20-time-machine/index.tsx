import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step20Layout } from './layout';
import { step20Views } from './views';

export function Step20TimeMachineExample() {
  return (
    <RedDokiaWorkbench
      views={step20Views}
      defaultLayout={step20Layout}
      showTopBar={false}
      showStatusBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step20TimeMachineExample;

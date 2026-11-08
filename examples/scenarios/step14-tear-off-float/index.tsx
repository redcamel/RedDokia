import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step14Layout } from './layout';
import { step14Views } from './views';

export function Step14TearOffFloatExample() {
  return (
    <RedDokiaWorkbench
      views={step14Views}
      defaultLayout={step14Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step14TearOffFloatExample;

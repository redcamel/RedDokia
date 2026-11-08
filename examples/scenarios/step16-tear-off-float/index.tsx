import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step16Layout } from './layout';
import { step16Views } from './views';

export function Step16TearOffFloatExample() {
  return (
    <RedDokiaWorkbench
      views={step16Views}
      defaultLayout={step16Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step16TearOffFloatExample;

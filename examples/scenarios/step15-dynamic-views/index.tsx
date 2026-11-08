import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step15Layout } from './layout';
import { step15Views } from './views';

export function Step15DynamicViewsExample() {
  return (
    <RedDokiaWorkbench
      views={step15Views}
      defaultLayout={step15Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step15DynamicViewsExample;

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step13Layout } from './layout';
import { step13Views } from './views';

export function Step13DynamicViewsExample() {
  return (
    <RedDokiaWorkbench
      views={step13Views}
      defaultLayout={step13Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step13DynamicViewsExample;

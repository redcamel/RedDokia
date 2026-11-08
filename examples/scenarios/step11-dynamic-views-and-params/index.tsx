import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step11Layout } from './layout';
import { step11Views } from './views';

export function Step11DynamicViewsAndParamsExample() {
  return (
    <RedDokiaWorkbench
      views={step11Views}
      defaultLayout={step11Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step11DynamicViewsAndParamsExample;

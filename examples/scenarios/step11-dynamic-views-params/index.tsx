import React from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step11Layout } from './layout';
import { step11Views } from './views';

export function Step11DynamicViewsParamsExample() {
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

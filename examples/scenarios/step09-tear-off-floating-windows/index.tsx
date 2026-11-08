import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step09Layout } from './layout';
import { step09Views } from './views';

export function Step09TearOffFloatingWindowsExample() {
  return (
    <RedDokiaWorkbench
      views={step09Views}
      defaultLayout={step09Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step09TearOffFloatingWindowsExample;

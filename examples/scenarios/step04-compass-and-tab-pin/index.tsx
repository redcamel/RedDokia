import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step04Layout } from './layout';
import { step04Views } from './views';

export function Step04CompassAndTabPinExample() {
  return (
    <RedDokiaWorkbench
      views={step04Views}
      defaultLayout={step04Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step04CompassAndTabPinExample;

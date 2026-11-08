import React from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step06Layout } from './layout';
import { step06Views } from './views';

export function Step06TabsAndGroupSwapExample() {
  return (
    <RedDokiaWorkbench
      views={step06Views}
      defaultLayout={step06Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

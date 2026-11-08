import React from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step12Layout } from './layout';
import { step12Views } from './views';

export function Step12FloatingWindowsExample() {
  return (
    <RedDokiaWorkbench
      views={step12Views}
      defaultLayout={step12Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

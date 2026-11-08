import React from 'react';
import { RedDokiaWorkbench } from '../../../src';
import { step08Layout } from './layout';
import { step08Views } from './views';

export function Step08DirtyAndBadgeExample() {
  return (
    <RedDokiaWorkbench
      views={step08Views}
      defaultLayout={step08Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

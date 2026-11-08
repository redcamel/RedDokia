import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step12Layout } from './layout';
import { step12Views } from './views';

export function Step12MruBulkCloseExample() {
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

export default Step12MruBulkCloseExample;

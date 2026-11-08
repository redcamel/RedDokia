import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step03Layout } from './layout';
import { step03Views } from './views';

export function Step03ConstraintsSnapExample() {
  return (
    <RedDokiaWorkbench
      views={step03Views}
      defaultLayout={step03Layout}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step03ConstraintsSnapExample;

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step05Layout } from './layout';
import { step05Views } from './views';

export function Step05EdgeSlotsExample() {
  return (
    <RedDokiaWorkbench
      views={step05Views}
      defaultLayout={step05Layout}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step05EdgeSlotsExample;

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step02Layout } from './layout';
import { step02Views } from './views';

export function Step02ConstraintsAndSnapExample() {
  return (
    <RedDokiaWorkbench
      views={step02Views}
      defaultLayout={step02Layout}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step02ConstraintsAndSnapExample;

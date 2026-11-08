import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step12Layout } from './layout';
import { step12Views } from './views';

export function Step12EdgeSlotsAndSlideDrawerExample() {
  return (
    <RedDokiaWorkbench
      views={step12Views}
      defaultLayout={step12Layout}
      edgeDrawerSlots={['right-top', 'right-bottom']}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step12EdgeSlotsAndSlideDrawerExample;

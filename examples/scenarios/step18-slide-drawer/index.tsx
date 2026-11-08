import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step18Layout } from './layout';
import { step18Views } from './views';

export function Step18SlideDrawerExample() {
  return (
    <RedDokiaWorkbench
      views={step18Views}
      defaultLayout={step18Layout}
      edgeDrawerSlots={['right-top', 'right-bottom']}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step18SlideDrawerExample;

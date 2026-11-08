import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step16Layout } from './layout';
import { step16Views } from './views';

export function Step16SlideDrawerExample() {
  return (
    <RedDokiaWorkbench
      views={step16Views}
      defaultLayout={step16Layout}
      edgeDrawerSlots={['right-top', 'right-bottom']}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step16SlideDrawerExample;

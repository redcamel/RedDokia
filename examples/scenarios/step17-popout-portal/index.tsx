import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step17Layout } from './layout';
import { step17Views } from './views';

export function Step17PopoutPortalExample() {
  return (
    <RedDokiaWorkbench
      views={step17Views}
      defaultLayout={step17Layout}
      showTopBar={false}
      showStatusBar={true}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step17PopoutPortalExample;

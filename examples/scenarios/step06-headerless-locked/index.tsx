import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step06LayoutSchema } from './layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

export function Step06HeaderlessLockedExample() {
  return (
    <RedDokiaWorkbench
      views={step06ViewsSchema}
      defaultLayout={step06LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step06HeaderlessLockedExample;

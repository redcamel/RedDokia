import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step16LayoutSchema } from './layoutSchema';
import { step16ViewsSchema } from './viewsSchema';

export function Step16TearOffFloatExample() {
  return (
    <RedDokiaWorkbench
      views={step16ViewsSchema}
      defaultLayout={step16LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step16TearOffFloatExample;

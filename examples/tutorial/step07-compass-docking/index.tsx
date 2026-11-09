import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step07LayoutSchema } from './layoutSchema';
import { step07ViewsSchema } from './viewsSchema';

export function Step07CompassDockingExample() {
  return (
    <RedDokiaWorkbench
      views={step07ViewsSchema}
      defaultLayout={step07LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step07CompassDockingExample;

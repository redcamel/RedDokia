import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step11LayoutSchema } from './layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

export function Step11CompassDockingExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step11ViewsSchema}
      defaultLayout={step11LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step11CompassDockingExample;

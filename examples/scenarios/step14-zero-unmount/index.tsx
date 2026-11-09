import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step14LayoutSchema } from './layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

export function Step14ZeroUnmountExample() {
  return (
    <RedDokiaWorkbench
      views={step14ViewsSchema}
      defaultLayout={step14LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step14ZeroUnmountExample;

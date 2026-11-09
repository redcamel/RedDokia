import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

export function Step01BasicSplitExample() {
  return (
    <RedDokiaWorkbench
      views={step01ViewsSchema}
      defaultLayout={step01LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step01BasicSplitExample;

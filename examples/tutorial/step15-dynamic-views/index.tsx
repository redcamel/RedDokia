import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step15LayoutSchema } from './layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

export function Step15DynamicViewsExample() {
  return (
    <RedDokiaWorkbench
      views={step15ViewsSchema}
      defaultLayout={step15LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step15DynamicViewsExample;

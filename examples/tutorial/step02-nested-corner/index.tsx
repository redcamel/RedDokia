import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step02LayoutSchema } from './layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

export function Step02NestedCornerExample() {
  return (
    <RedDokiaWorkbench
      views={step02ViewsSchema}
      defaultLayout={step02LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step02NestedCornerExample;

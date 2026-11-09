import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step10LayoutSchema } from './layoutSchema';
import { step10ViewsSchema } from './viewsSchema';

export function Step10DirtyBadgeExample() {
  return (
    <RedDokiaWorkbench
      views={step10ViewsSchema}
      defaultLayout={step10LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step10DirtyBadgeExample;

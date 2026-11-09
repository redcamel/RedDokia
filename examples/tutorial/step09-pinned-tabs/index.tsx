import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step09LayoutSchema } from './layoutSchema';
import { step09ViewsSchema } from './viewsSchema';

export function Step09PinnedTabsExample() {
  return (
    <RedDokiaWorkbench
      views={step09ViewsSchema}
      defaultLayout={step09LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step09PinnedTabsExample;

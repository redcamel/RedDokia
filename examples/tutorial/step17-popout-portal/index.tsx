import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step17LayoutSchema } from './layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

export function Step17PopoutPortalExample() {
  return (
    <RedDokiaWorkbench
      views={step17ViewsSchema}
      defaultLayout={step17LayoutSchema}
      showTopBar={false}
      showStatusBar={true}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step17PopoutPortalExample;

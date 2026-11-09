import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step08LayoutSchema } from './layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

export function Step08PreviewRenameExample() {
  return (
    <RedDokiaWorkbench
      views={step08ViewsSchema}
      defaultLayout={step08LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step08PreviewRenameExample;

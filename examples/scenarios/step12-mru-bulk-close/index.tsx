import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step12LayoutSchema } from './layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

export function Step12MruBulkCloseExample() {
  return (
    <RedDokiaWorkbench
      views={step12ViewsSchema}
      defaultLayout={step12LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step12MruBulkCloseExample;

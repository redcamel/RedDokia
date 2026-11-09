import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step20LayoutSchema } from './layoutSchema';
import { step20ViewsSchema } from './viewsSchema';

export function Step20TimeMachineExample() {
  return (
    <RedDokiaWorkbench
      views={step20ViewsSchema}
      defaultLayout={step20LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step20TimeMachineExample;

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step05LayoutSchema } from './layoutSchema';
import { step05ViewsSchema } from './viewsSchema';

export function Step05EdgeSlotsExample() {
  return (
    <RedDokiaWorkbench
      views={step05ViewsSchema}
      defaultLayout={step05LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step05EdgeSlotsExample;

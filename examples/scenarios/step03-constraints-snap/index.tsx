import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

export function Step03ConstraintsSnapExample() {
  return (
    <RedDokiaWorkbench
      views={step03ViewsSchema}
      defaultLayout={step03LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step03ConstraintsSnapExample;

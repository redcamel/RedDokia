import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step06LayoutSchema } from './layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

export function Step06EdgeSlotsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step06ViewsSchema}
      defaultLayout={step06LayoutSchema}
      showTopBar={false}
      showStatusBar={true}
      {...props}
    />
  );
}

export default Step06EdgeSlotsExample;

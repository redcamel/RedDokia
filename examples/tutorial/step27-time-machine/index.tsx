import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step27LayoutSchema } from './layoutSchema';
import { step27ViewsSchema } from './viewsSchema';

export function Step27TimeMachineExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step27ViewsSchema}
      defaultLayout={step27LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      {...props}
    />
  );
}

export default Step27TimeMachineExample;

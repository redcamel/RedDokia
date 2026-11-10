import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step08LayoutSchema } from './layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

export function Step08HeaderlessLockedExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step08ViewsSchema}
      defaultLayout={step08LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step08HeaderlessLockedExample;

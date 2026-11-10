import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step24LayoutSchema } from './layoutSchema';
import { step24ViewsSchema } from './viewsSchema';

export function Step24PopoutPortalExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step24ViewsSchema}
      defaultLayout={step24LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step24PopoutPortalExample;

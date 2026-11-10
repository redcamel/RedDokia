import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step17LayoutSchema } from './layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

export function Step17BulkCloseMruExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step17ViewsSchema}
      defaultLayout={step17LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step17BulkCloseMruExample;

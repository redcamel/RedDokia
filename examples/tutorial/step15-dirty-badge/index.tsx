import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step15LayoutSchema } from './layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

export function Step15DirtyBadgeExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step15ViewsSchema}
      defaultLayout={step15LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step15DirtyBadgeExample;

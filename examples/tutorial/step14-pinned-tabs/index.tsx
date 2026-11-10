import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step14LayoutSchema } from './layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

export function Step14PinnedTabsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step14ViewsSchema}
      defaultLayout={step14LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step14PinnedTabsExample;

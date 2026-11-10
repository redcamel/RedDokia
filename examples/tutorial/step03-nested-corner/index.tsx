import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

export function Step03NestedCornerExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step03ViewsSchema}
      defaultLayout={step03LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step03NestedCornerExample;

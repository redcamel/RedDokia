import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step21LayoutSchema } from './layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

export function Step21DynamicViewsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step21ViewsSchema}
      defaultLayout={step21LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step21DynamicViewsExample;

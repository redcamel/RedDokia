import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step12LayoutSchema } from './layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

export function Step12PreviewTabExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step12ViewsSchema}
      defaultLayout={step12LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step12PreviewTabExample;

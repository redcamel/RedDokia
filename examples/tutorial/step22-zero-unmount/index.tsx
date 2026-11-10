import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step22LayoutSchema } from './layoutSchema';
import { step22ViewsSchema } from './viewsSchema';

export function Step22ZeroUnmountExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step22ViewsSchema}
      defaultLayout={step22LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step22ZeroUnmountExample;

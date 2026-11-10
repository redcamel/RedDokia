import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step23LayoutSchema } from './layoutSchema';
import { step23ViewsSchema } from './viewsSchema';

export function Step23FloatingWindowsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step23ViewsSchema}
      defaultLayout={step23LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step23FloatingWindowsExample;

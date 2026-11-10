import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step02LayoutSchema } from './layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

export function Step02BasicSplitExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step02ViewsSchema}
      defaultLayout={step02LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step02BasicSplitExample;

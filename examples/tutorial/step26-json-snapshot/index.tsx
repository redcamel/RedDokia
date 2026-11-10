import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step26LayoutSchema } from './layoutSchema';
import { step26ViewsSchema } from './viewsSchema';

export function Step26JsonSnapshotExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step26ViewsSchema}
      defaultLayout={step26LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step26JsonSnapshotExample;

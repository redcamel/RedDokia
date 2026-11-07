import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP3_VIEWS } from './views';
import { STEP3_LAYOUT } from './layout';

export function Step3MultiTabsZeroUnmountExample() {
  return (
    <RedDokiaWorkbench
      title="Step 3: Multi-Tabs & Zero-Unmount Portal"
      logoText="S3"
      showTopBar={false}
      showEdgeBars={false}
      showStatusBar={false}
      storageKey="reddokia-step3-v2"
      views={STEP3_VIEWS}
      defaultLayout={STEP3_LAYOUT}
    />
  );
}

export default Step3MultiTabsZeroUnmountExample;

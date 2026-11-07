import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP4_VIEWS } from './views';
import { STEP4_LAYOUT } from './layout';

export function Step4EdgeSlotsExample() {
  return (
    <RedDokiaWorkbench
      title="Step 4: 5-Corner EdgeSlot Tool Windows"
      logoText="S4"
      showTopBar={false}
      showEdgeBars={true}
      showStatusBar={true}
      storageKey="reddokia-step4-v2"
      views={STEP4_VIEWS}
      defaultLayout={STEP4_LAYOUT}
    />
  );
}

export default Step4EdgeSlotsExample;

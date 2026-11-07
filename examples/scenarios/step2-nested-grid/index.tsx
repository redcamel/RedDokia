import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP2_VIEWS } from './views';
import { STEP2_LAYOUT } from './layout';

export function Step2NestedGridExample() {
  return (
    <RedDokiaWorkbench
      title="Step 2: Nested Split & Root-Edge Drop Zones"
      logoText="S2"
      showTopBar={false}
      showEdgeBars={false}
      showStatusBar={false}
      storageKey="reddokia-step2-v2"
      views={STEP2_VIEWS}
      defaultLayout={STEP2_LAYOUT}
    />
  );
}

export default Step2NestedGridExample;

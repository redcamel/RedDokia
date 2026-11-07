import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { STEP6_VIEWS } from './views';
import { STEP6_LAYOUT } from './layout';

export function Step6DynamicViewsAndParamsExample() {
  return (
    <RedDokiaWorkbench
      title="Step 6: Dynamic Views, templateId & Runtime Params"
      logoText="S6"
      showTopBar={false}
      showEdgeBars={false}
      showStatusBar={false}
      storageKey="reddokia-step6-v2"
      views={STEP6_VIEWS}
      defaultLayout={STEP6_LAYOUT}
    />
  );
}

export default Step6DynamicViewsAndParamsExample;

import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step05Layout } from './layout';
import { step05Views } from './views';

export function Step05PreviewAndInlineRenameExample() {
  return (
    <RedDokiaWorkbench
      views={step05Views}
      defaultLayout={step05Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step05PreviewAndInlineRenameExample;

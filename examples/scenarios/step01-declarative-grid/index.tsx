import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step01Layout } from './layout';
import { step01Views } from './views';

export function Step01DeclarativeGridExample() {
  return (
    <RedDokiaWorkbench
      views={step01Views}
      defaultLayout={step01Layout}
      showTopBar={false}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step01DeclarativeGridExample;

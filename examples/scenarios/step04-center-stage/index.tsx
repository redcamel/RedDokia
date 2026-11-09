import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step04LayoutSchema } from './layoutSchema';
import { step04ViewsSchema } from './viewsSchema';

export function Step04CenterStageExample() {
  return (
    <RedDokiaWorkbench
      views={step04ViewsSchema}
      defaultLayout={step04LayoutSchema}
      showStatusBar={false}
      showLeftEdgeBar={false}
      showRightEdgeBar={false}
    />
  );
}

export default Step04CenterStageExample;

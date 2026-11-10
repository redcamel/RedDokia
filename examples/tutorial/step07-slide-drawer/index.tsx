import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step07LayoutSchema } from './layoutSchema';
import { step07ViewsSchema } from './viewsSchema';

export function Step07SlideDrawerExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step07ViewsSchema}
      defaultLayout={step07LayoutSchema}
      edgeDrawerSlots={['left-top', 'right-top']}
      showTopBar={false}
      showStatusBar={false}
      {...props}
    />
  );
}

export default Step07SlideDrawerExample;

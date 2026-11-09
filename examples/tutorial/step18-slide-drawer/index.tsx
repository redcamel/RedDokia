import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step18LayoutSchema } from './layoutSchema';
import { step18ViewsSchema } from './viewsSchema';

export function Step18SlideDrawerExample() {
  return (
    <RedDokiaWorkbench
      views={step18ViewsSchema}
      defaultLayout={step18LayoutSchema}
      edgeDrawerSlots={['right-top', 'right-bottom']}
      showTopBar={false}
      showStatusBar={false}
    />
  );
}

export default Step18SlideDrawerExample;

import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step30LayoutSchema } from './layoutSchema';
import { step30ViewsSchema } from './viewsSchema';
import { writeResizeStreamDom } from './panels';

export function Step30ResizeA11yExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step30ViewsSchema}
      defaultLayout={step30LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
      onViewResize={event => {
        writeResizeStreamDom(event.viewId, event.width, event.height);
        props.onViewResize?.(event);
      }}
    />
  );
}

export default Step30ResizeA11yExample;

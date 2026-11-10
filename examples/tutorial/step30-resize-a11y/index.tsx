import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step30LayoutSchema } from './layoutSchema';
import { step30ViewsSchema } from './viewsSchema';
import { writeResizeStreamDom } from './panels';

export function Step30ResizeA11yExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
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

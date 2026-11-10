import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step30LayoutSchema } from './layoutSchema';
import { step30ViewsSchema } from './viewsSchema';
import { writeResizeStreamDom } from './panels';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step30ResizeA11yExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  const { onViewResize, ...restProps } = props;

  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step30ViewsSchema}
        defaultLayout={step30LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...restProps}
        onViewResize={ev => {
          writeResizeStreamDom(ev.viewId, ev.width, ev.height);
          onViewResize?.(ev);
        }}
      />
    </div>
  );
}

export default Step30ResizeA11yExample;

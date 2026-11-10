import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step24LayoutSchema } from './layoutSchema';
import { step24ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step24PopoutPortalExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step24ViewsSchema}
        defaultLayout={step24LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
      />
    </div>
  );
}

export default Step24PopoutPortalExample;

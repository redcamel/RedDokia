import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step26LayoutSchema } from './layoutSchema';
import { step26ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step26JsonSnapshotExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step26ViewsSchema}
        defaultLayout={step26LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
      />
    </div>
  );
}

export default Step26JsonSnapshotExample;

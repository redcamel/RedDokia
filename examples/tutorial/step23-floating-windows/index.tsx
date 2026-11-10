import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step23LayoutSchema } from './layoutSchema';
import { step23ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step23FloatingWindowsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step23ViewsSchema}
        defaultLayout={step23LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
      />
    </div>
  );
}

export default Step23FloatingWindowsExample;

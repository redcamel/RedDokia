import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step21LayoutSchema } from './layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step21DynamicViewsExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step21ViewsSchema}
        defaultLayout={step21LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        showEdgeBars={false}
        {...props}
      />
    </div>
  );
}

export default Step21DynamicViewsExample;

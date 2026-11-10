import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step27LayoutSchema } from './layoutSchema';
import { step27ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step27TimeMachineExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step27ViewsSchema}
        defaultLayout={step27LayoutSchema}
        showTopBar={false}
        showStatusBar={false}
        {...props}
      />
    </div>
  );
}

export default Step27TimeMachineExample;

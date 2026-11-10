import 'reddokia/style.css';
import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step29LayoutSchema } from './layoutSchema';
import { step29ViewsSchema } from './viewsSchema';

const containerStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  minHeight: 420
};

export function Step29ThemesI18nExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <div style={containerStyle}>
      <RedDokiaWorkbench
        views={step29ViewsSchema}
        defaultLayout={step29LayoutSchema}
        showTopBar={true}
        showStatusBar={true}
        {...props}
      />
    </div>
  );
}

export default Step29ThemesI18nExample;

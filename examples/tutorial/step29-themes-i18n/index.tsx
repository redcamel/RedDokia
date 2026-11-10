import React from 'react';
import { RedDokiaWorkbench, type RedDokiaWorkbenchProps } from 'reddokia';
import { step29LayoutSchema } from './layoutSchema';
import { step29ViewsSchema } from './viewsSchema';

export function Step29ThemesI18nExample(props: Partial<RedDokiaWorkbenchProps> = {}) {
  return (
    <RedDokiaWorkbench
      views={step29ViewsSchema}
      defaultLayout={step29LayoutSchema}
      showTopBar={true}
      showStatusBar={true}
      {...props}
    />
  );
}

export default Step29ThemesI18nExample;

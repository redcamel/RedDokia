import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step19Layout } from './layout';
import { step19Views } from './views';

export function Step19CssThemesExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia Theme Showcase"
      defaultThemeId="ws-islands"
      views={step19Views}
      defaultLayout={step19Layout}
    />
  );
}

export default Step19CssThemesExample;

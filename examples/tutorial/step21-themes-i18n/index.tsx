import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step21LayoutSchema } from './layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

export function Step21ThemesI18nExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia Theme & i18n Showcase"
      logoText="TH"
      views={step21ViewsSchema}
      defaultLayout={step21LayoutSchema}
    />
  );
}

export default Step21ThemesI18nExample;

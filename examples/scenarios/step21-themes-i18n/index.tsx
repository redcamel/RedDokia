import React from 'react';
import { RedDokiaWorkbench } from 'reddokia';
import { step21Layout } from './layout';
import { step21Views } from './views';

export function Step21ThemesI18nExample() {
  return (
    <RedDokiaWorkbench
      title="RedDokia Theme & i18n Showcase"
      logoText="TH"
      views={step21Views}
      defaultLayout={step21Layout}
    />
  );
}

export default Step21ThemesI18nExample;

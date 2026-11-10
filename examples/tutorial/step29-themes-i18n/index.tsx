import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step29LayoutSchema } from './layoutSchema';
import { step29ViewsSchema } from './viewsSchema';

export function Step29ThemesI18nExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step29ViewsSchema}
      defaultLayout={step29LayoutSchema}
      showTopBar={true}
      showStatusBar={true}
      {...props}
    />
  );
}

export default Step29ThemesI18nExample;

import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step01LayoutSchema } from './layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

export function Step01QuickstartExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step01ViewsSchema}
      defaultLayout={step01LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step01QuickstartExample;

import { RedDokia } from 'reddokia/react';
import { step01LayoutSchema } from '../../layoutSchema';
import { step01ViewsSchema } from './viewsSchema';

export function Step01QuickstartExample() {
  return (
    <RedDokia
      views={step01ViewsSchema}
      defaultLayout={step01LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
    />
  );
}

export default Step01QuickstartExample;

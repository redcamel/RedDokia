import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step24LayoutSchema } from './layoutSchema';
import { step24ViewsSchema } from './viewsSchema';

export function Step24PopoutPortalExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step24ViewsSchema}
      defaultLayout={step24LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step24PopoutPortalExample;

import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step17LayoutSchema } from './layoutSchema';
import { step17ViewsSchema } from './viewsSchema';

export function Step17BulkCloseMruExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step17ViewsSchema}
      defaultLayout={step17LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step17BulkCloseMruExample;

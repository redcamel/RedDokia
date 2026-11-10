import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step08LayoutSchema } from './layoutSchema';
import { step08ViewsSchema } from './viewsSchema';

export function Step08HeaderlessLockedExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step08ViewsSchema}
      defaultLayout={step08LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step08HeaderlessLockedExample;

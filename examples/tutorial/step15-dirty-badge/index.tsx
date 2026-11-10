import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step15LayoutSchema } from './layoutSchema';
import { step15ViewsSchema } from './viewsSchema';

export function Step15DirtyBadgeExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step15ViewsSchema}
      defaultLayout={step15LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step15DirtyBadgeExample;

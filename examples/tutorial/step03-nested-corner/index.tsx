import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step03LayoutSchema } from './layoutSchema';
import { step03ViewsSchema } from './viewsSchema';

export function Step03NestedCornerExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step03ViewsSchema}
      defaultLayout={step03LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step03NestedCornerExample;

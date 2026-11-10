import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step21LayoutSchema } from './layoutSchema';
import { step21ViewsSchema } from './viewsSchema';

export function Step21DynamicViewsExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step21ViewsSchema}
      defaultLayout={step21LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step21DynamicViewsExample;

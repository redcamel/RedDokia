import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step14LayoutSchema } from './layoutSchema';
import { step14ViewsSchema } from './viewsSchema';

export function Step14PinnedTabsExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step14ViewsSchema}
      defaultLayout={step14LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step14PinnedTabsExample;

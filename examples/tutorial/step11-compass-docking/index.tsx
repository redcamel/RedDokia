import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step11LayoutSchema } from './layoutSchema';
import { step11ViewsSchema } from './viewsSchema';

export function Step11CompassDockingExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step11ViewsSchema}
      defaultLayout={step11LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step11CompassDockingExample;

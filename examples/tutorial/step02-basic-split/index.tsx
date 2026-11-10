import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step02LayoutSchema } from './layoutSchema';
import { step02ViewsSchema } from './viewsSchema';

export function Step02BasicSplitExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step02ViewsSchema}
      defaultLayout={step02LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step02BasicSplitExample;

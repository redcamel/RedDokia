import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step12LayoutSchema } from './layoutSchema';
import { step12ViewsSchema } from './viewsSchema';

export function Step12PreviewTabExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step12ViewsSchema}
      defaultLayout={step12LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step12PreviewTabExample;

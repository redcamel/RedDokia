import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step06LayoutSchema } from './layoutSchema';
import { step06ViewsSchema } from './viewsSchema';

export function Step06EdgeSlotsExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step06ViewsSchema}
      defaultLayout={step06LayoutSchema}
      showTopBar={false}
      showStatusBar={true}
      {...props}
    />
  );
}

export default Step06EdgeSlotsExample;

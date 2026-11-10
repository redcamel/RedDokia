import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step27LayoutSchema } from './layoutSchema';
import { step27ViewsSchema } from './viewsSchema';

export function Step27TimeMachineExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step27ViewsSchema}
      defaultLayout={step27LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      {...props}
    />
  );
}

export default Step27TimeMachineExample;

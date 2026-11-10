import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step23LayoutSchema } from './layoutSchema';
import { step23ViewsSchema } from './viewsSchema';

export function Step23FloatingWindowsExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step23ViewsSchema}
      defaultLayout={step23LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step23FloatingWindowsExample;

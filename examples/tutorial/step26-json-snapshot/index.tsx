import { RedDokia, type RedDokiaProps } from 'reddokia/react';
import { step26LayoutSchema } from './layoutSchema';
import { step26ViewsSchema } from './viewsSchema';

export function Step26JsonSnapshotExample(props: Partial<RedDokiaProps> = {}) {
  return (
    <RedDokia
      views={step26ViewsSchema}
      defaultLayout={step26LayoutSchema}
      showTopBar={false}
      showStatusBar={false}
      showEdgeBars={false}
      {...props}
    />
  );
}

export default Step26JsonSnapshotExample;

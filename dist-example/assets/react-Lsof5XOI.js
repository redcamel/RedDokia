var e=`import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      locale="ko"
      localeStrings={{
        closeTabTooltip: '탭 닫기 (Custom)',
      }}
    />
  );
}
`;export{e as default};
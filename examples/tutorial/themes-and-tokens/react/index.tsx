import { RedDokia } from 'reddokia/react';
import { layoutSchema } from '../layoutSchema';
import { viewsSchema } from './viewsSchema';

export default function App() {
  return (
    <RedDokia
      views={viewsSchema}
      layout={layoutSchema}
      themeTokens={{
        accent: '#6366f1',
        islandRadius: '10px',
      }}
    />
  );
}

import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia/react';
import ConsolePanel from './ConsolePanel';
import EditorPanel from './EditorPanel';
import ExplorerPanel from './ExplorerPanel';
import InspectorPanel from './InspectorPanel';
import PreviewPanel from './PreviewPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    icon: RedDokiaIcons.FolderTree,
    closable: false,
    component: ExplorerPanel,
  },
  {
    id: 'editor-app',
    title: 'App.tsx',
    icon: RedDokiaIcons.FileCode,
    component: EditorPanel,
  },
  {
    id: 'preview',
    title: 'Preview',
    icon: RedDokiaIcons.Sparkles,
    component: PreviewPanel,
  },
  {
    id: 'inspector',
    title: 'Inspector',
    icon: RedDokiaIcons.Sliders,
    closable: false,
    component: InspectorPanel,
  },
  {
    id: 'console',
    title: 'Console',
    icon: RedDokiaIcons.Terminal,
    closable: false,
    component: ConsolePanel,
  },
];

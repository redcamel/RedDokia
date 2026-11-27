var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import LiveCanvasPanel from './LiveCanvasPanel.svelte';
import NotesPanel from './NotesPanel.svelte';
import ResizeLogPanel from './ResizeLogPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'live-canvas',
    title: 'Live Canvas',
    icon: RedDokiaIcons.Sparkles,
    component: LiveCanvasPanel,
  },
  {
    id: 'notes',
    title: 'Notes (Pause Test)',
    icon: RedDokiaIcons.FileText,
    component: NotesPanel,
  },
  {
    id: 'resize-log',
    title: 'Geometry Monitor',
    icon: RedDokiaIcons.Sliders,
    component: ResizeLogPanel,
  },
];
`;export{e as default};
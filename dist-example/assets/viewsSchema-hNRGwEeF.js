var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import LiveCanvasPanel from './LiveCanvasPanel';
import NotesPanel from './NotesPanel';
import ResizeLogPanel from './ResizeLogPanel';

/**
 * [EN] View registry for the resize & visibility lifecycle tutorial.
 * [KO] 리사이즈 및 가시성 라이프사이클 튜토리얼용 React 뷰 레지스트리입니다.
 */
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
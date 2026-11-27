/**
 * [EN] Tracks live pixel dimensions (`width`, `height`) and tab visibility (`active`, `visible`) via props and `onViewResize`.
 * [KO] 뷰 props(`width`, `height`, `active`, `visible`)와 `onViewResize`로 리사이즈·가시성 라이프사이클을 추적합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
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

import type { RedDokiaViewSchema } from 'reddokia';
import CornerSashPanel from './CornerSashPanel.svelte';
import SashGuidePanel from './SashGuidePanel.svelte';
import ResizeStreamPanel from './ResizeStreamPanel.svelte';

/**
 * [EN] View registry mapping the Step 30 120fps resize & A11y panels to Svelte 5 components (`.svelte`).
 * [KO] Step 30 120fps 리사이즈 및 접근성(A11y) 패널들을 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step30ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'resize-stream',
    title: '120fps Resize Stream',
    badge: '0-GC',
    closable: false,
    component: ResizeStreamPanel,
  },
  {
    id: 'sash-guide',
    title: 'WAI-ARIA Sash Guide',
    component: SashGuidePanel,
  },
  {
    id: 'corner-sash',
    title: 'Equalize & Corner Sash',
    component: CornerSashPanel,
  },
];

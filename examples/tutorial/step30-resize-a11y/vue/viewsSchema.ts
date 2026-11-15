import type { RedDokiaViewSchema } from 'reddokia';
import CornerSashPanel from './CornerSashPanel.vue';
import SashGuidePanel from './SashGuidePanel.vue';
import ResizeStreamPanel from './ResizeStreamPanel.vue';

/**
 * [EN] View registry mapping the Step 30 120fps resize & A11y panels to Vue 3 Single-File Components (`.vue`).
 * [KO] Step 30 120fps 리사이즈 및 접근성(A11y) 패널들을 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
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

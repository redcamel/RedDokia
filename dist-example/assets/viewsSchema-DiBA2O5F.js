var e=`import type { RedDokiaViewSchema } from 'reddokia';
import TopLeftPanel from './TopLeftPanel.svelte';
import BottomLeftPanel from './BottomLeftPanel.svelte';
import TopRightPanel from './TopRightPanel.svelte';
import BottomRightPanel from './BottomRightPanel.svelte';

/**
 * [EN] Register the 4 nested split panels with \`id\`, \`title\`, and \`component\`.
 * [KO] 중첩 분할 그리드의 4개 패널을 \`id\`, \`title\`, \`component\`로 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'top-left', title: 'Top-Left (col)', component: TopLeftPanel },
  { id: 'bottom-left', title: 'Bottom-Left (col)', component: BottomLeftPanel },
  { id: 'top-right', title: 'Left-Right A (row)', component: TopRightPanel },
  { id: 'bottom-right', title: 'Left-Right B (row)', component: BottomRightPanel },
];
`;export{e as default};
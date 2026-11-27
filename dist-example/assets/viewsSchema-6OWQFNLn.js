var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import CloseGuardPanel from './CloseGuardPanel.svelte';

/**
 * [EN] View registry mapping the unsaved draft tab and saved notes tab to CloseGuardPanel.svelte.
 * [KO] 미저장 탭과 저장된 탭 뷰 ID를 \`CloseGuardPanel.svelte\`와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'unsaved-doc',
    title: 'Close Guard (Unsaved)',
    icon: RedDokiaIcons.FileCode,
    dirty: true,
    component: CloseGuardPanel,
  },
  {
    id: 'clean-doc',
    title: 'Close Guard (Saved)',
    icon: RedDokiaIcons.FileText,
    dirty: false,
    component: CloseGuardPanel,
  },
];
`;export{e as default};
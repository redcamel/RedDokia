/**
 * [EN] Uses `locked: true` to block drops/closes and `showHeader: false` for chromeless canvas/preview panels.
 * [KO] `locked: true`로 탭 이동·닫기를 잠그고, `showHeader: false`로 탭 바 없는 순수 뷰포트를 구성합니다.
 */
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import EditableDocPanel from './EditableDocPanel.svelte';
import LockedPreviewPanel from './LockedPreviewPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'editable-doc',
    title: 'Editable Document',
    icon: fileCodeIcon,
    component: EditableDocPanel,
  },
  {
    id: 'locked-preview',
    title: 'Locked Preview',
    icon: RedDokiaIcons.Lock,
    component: LockedPreviewPanel,
  },
];

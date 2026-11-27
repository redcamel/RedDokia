var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EditableDocPanel from './EditableDocPanel.vue';
import LockedPreviewPanel from './LockedPreviewPanel.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'editable-doc',
    title: 'Editable Document',
    icon: RedDokiaIcons.FileCode,
    component: EditableDocPanel,
  },
  {
    id: 'locked-preview',
    title: 'Locked Preview',
    icon: RedDokiaIcons.Lock,
    component: LockedPreviewPanel,
  },
];
`;export{e as default};
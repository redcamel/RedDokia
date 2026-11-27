var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import WorkspacePanel from './WorkspacePanel.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'editor-main',
    title: 'Editor.vue',
    icon: RedDokiaIcons.FileCode,
    component: WorkspacePanel,
  },
  {
    id: 'preview-stage',
    title: 'Preview',
    icon: RedDokiaIcons.Sparkles,
    component: WorkspacePanel,
  },
  {
    id: 'inspector-panel',
    title: 'Inspector',
    icon: RedDokiaIcons.Sliders,
    component: WorkspacePanel,
  },
];
`;export{e as default};
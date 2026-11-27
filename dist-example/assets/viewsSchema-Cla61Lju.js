var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import MarkdownEditorPanel from './MarkdownEditorPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'note-welcome',
    title: 'welcome.md',
    icon: RedDokiaIcons.FileText,
    params: { noteId: 'note-welcome' },
    component: MarkdownEditorPanel,
  },
  {
    id: 'note-architecture',
    title: 'architecture.md',
    icon: RedDokiaIcons.FileText,
    params: { noteId: 'note-architecture' },
    component: MarkdownEditorPanel,
  },
  {
    id: 'markdown-editor',
    templateId: 'markdown-editor',
    title: 'Markdown Editor',
    icon: RedDokiaIcons.FileText,
    component: MarkdownEditorPanel,
  },
];
`;export{e as default};
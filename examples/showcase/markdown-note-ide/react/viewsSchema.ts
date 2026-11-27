import {
  RedDokiaIcons,
  type RedDokiaTabContextMenuProps,
  type RedDokiaViewSchema,
} from 'reddokia';
import { saveNoteAsMd } from '../notesStore';
import MarkdownEditorPanel from './MarkdownEditorPanel';

const noteContextMenuItems = ({ viewId, viewSpec }: RedDokiaTabContextMenuProps) => {
  const noteId = String(viewSpec?.params?.noteId ?? viewId);
  return [
    {
      id: 'save-note-md',
      label: 'Save Note (.md)',
      icon: RedDokiaIcons.FileCode,
      action: () => {
        void saveNoteAsMd(noteId);
      },
    },
  ];
};

export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'note-welcome',
    title: 'welcome.md',
    icon: RedDokiaIcons.FileText,
    params: { noteId: 'note-welcome' },
    contextMenuItems: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
  {
    id: 'note-architecture',
    title: 'architecture.md',
    icon: RedDokiaIcons.FileText,
    params: { noteId: 'note-architecture' },
    contextMenuItems: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
  {
    id: 'markdown-editor',
    templateId: 'markdown-editor',
    title: 'Markdown Editor',
    icon: RedDokiaIcons.FileText,
    contextMenuItems: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
];

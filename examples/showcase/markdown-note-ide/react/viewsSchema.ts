import { type RedDokiaTabContextMenuProps,
  type RedDokiaViewSchema, } from 'reddokia';
import fileCodeIcon from '../../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../../common/icons/file-text.svg?raw';
import { saveNoteAsMd } from '../notesStore';
import MarkdownEditorPanel from './MarkdownEditorPanel';

const noteContextMenuItems = ({ viewId, viewSchema }: RedDokiaTabContextMenuProps) => {
  const noteId = String(viewSchema?.params?.noteId ?? viewId);
  return [
    {
      id: 'save-note-md',
      label: 'Save Note (.md)',
      icon: fileCodeIcon,
      action: () => {
        void saveNoteAsMd(noteId);
      },
    },
  ];
};

/**
 * [EN] Showcase 02 view registry — registers initial Markdown note tabs and a dynamic note template with per-tab Save context menus.
 * [KO] 쇼케이스 02 뷰 레지스트리 — 초기 마크다운 노트 탭과 동적 노트 템플릿, 개별 탭 Save 컨텍스트 메뉴를 등록합니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'note-welcome',
    title: 'welcome.md',
    icon: fileTextIcon,
    params: { noteId: 'note-welcome' },
    tabContextMenu: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
  {
    id: 'note-architecture',
    title: 'architecture.md',
    icon: fileTextIcon,
    params: { noteId: 'note-architecture' },
    tabContextMenu: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
  {
    id: 'markdown-editor',
    templateId: 'markdown-editor',
    title: 'Markdown Editor',
    icon: fileTextIcon,
    tabContextMenu: noteContextMenuItems,
    component: MarkdownEditorPanel,
  },
];

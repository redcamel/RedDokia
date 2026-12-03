import { RedDokiaIcons,
  type RedDokiaController,
  type RedDokiaLayoutSchema,
  type RedDokiaTopBarMenu,
} from 'reddokia';
import fileCodeIcon from '../../common/icons/file-code.svg?raw';
import fileTextIcon from '../../common/icons/file-text.svg?raw';
import folderTreeIcon from '../../common/icons/folder-tree.svg?raw';
import paletteIcon from '../../common/icons/palette.svg?raw';
import { createNote,
  getNoteById,
  openImportMdDialog,
  saveActiveNoteAsMd,
  setActiveNote,
} from './notesStore';

function openNoteTab(ctrl: RedDokiaController, noteId: string, fallbackTitle: string): void {
  const title = getNoteById(noteId)?.title ?? fallbackTitle;
  setActiveNote(noteId);
  ctrl.openView(noteId, {
    templateId: 'markdown-editor',
    targetGroupId: 'contents',
    title,
    icon: fileTextIcon,
    params: { noteId },
  });
}

const topBarMenus: RedDokiaTopBarMenu[] = [
  {
    label: 'File',
    items: [
      {
        label: 'New Note',
        icon: fileTextIcon,
        action: (ctrl) => {
          const note = createNote();
          openNoteTab(ctrl, note.id, note.title);
        },
      },
      {
        label: 'Open Note (.md)...',
        icon: folderTreeIcon,
        action: (ctrl) => {
          openImportMdDialog((note) => openNoteTab(ctrl, note.id, note.title));
        },
      },
      {
        label: 'Save Note (.md)',
        icon: fileCodeIcon,
        dividerBefore: true,
        action: () => {
          void saveActiveNoteAsMd();
        },
      },
      {
        label: 'Open Sample',
        icon: RedDokiaIcons.Layers,
        dividerBefore: true,
        items: [
          {
            label: 'welcome.md',
            icon: fileTextIcon,
            action: (ctrl) => openNoteTab(ctrl, 'note-welcome', 'welcome.md'),
          },
          {
            label: 'architecture.md',
            icon: fileTextIcon,
            action: (ctrl) => openNoteTab(ctrl, 'note-architecture', 'architecture.md'),
          },
          {
            label: 'checklist.md',
            icon: fileTextIcon,
            action: (ctrl) => openNoteTab(ctrl, 'note-checklist', 'checklist.md'),
          },
        ],
      },
    ],
  },
  {
    label: 'View',
    items: [
      {
        label: 'Reset Layout',
        icon: RedDokiaIcons.Layout,
        action: (ctrl) => ctrl.resetLayout(),
      },
      {
        label: 'Switch Theme (Dark / Light)',
        icon: paletteIcon,
        dividerBefore: true,
        action: (ctrl) =>
          ctrl.setTheme(
            ctrl.getLayoutState().themeId === 'dark' ? 'light' : 'dark'
          ),
      },
    ],
  },
];

/**
 * [EN] Clean multi-tab Markdown IDE layout with a desktop TopBar; each document tab embeds its own toggleable Live Preview.
 * [KO] 상단 메뉴바(TopBar)와 멀티 문서 탭으로 구성된 마크다운 IDE 레이아웃입니다. 각 문서 탭 내부에서 소스와 라이브 프리뷰를 토글할 수 있습니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  topBar: {
    logoText: 'MD',
    title: 'Markdown Note IDE',
    badge: 'v1.0.2',
    menus: topBarMenus,
  },
  contents: ['note-welcome', 'note-architecture'],
};

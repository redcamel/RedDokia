var e=`/**
 * [EN] Lightweight in-memory multi-document Markdown store with per-note dirty tracking and \`.md\` file Open/Save.
 * [KO] 문서별 dirty 상태 추적과 외부 \`.md\` 파일 열기·저장을 지원하는 경량 인메모리 멀티 문서 마크다운 스토어입니다.
 */
interface FileWritableLike {
  write: (data: string) => Promise<void>;
  close: () => Promise<void>;
}

interface FileHandleLike {
  name: string;
  getFile: () => Promise<File>;
  createWritable: () => Promise<FileWritableLike>;
}

interface FilePickerWindow extends Window {
  showOpenFilePicker?: (options?: Record<string, unknown>) => Promise<FileHandleLike[]>;
  showSaveFilePicker?: (options?: Record<string, unknown>) => Promise<FileHandleLike>;
}

export interface MarkdownNote {
  id: string;
  title: string;
  content: string;
  savedContent: string;
  fileHandle?: FileHandleLike;
}

function createInitialNotes(): MarkdownNote[] {
  const seeds: Array<{ id: string; title: string; content: string }> = [
    {
      id: 'note-welcome',
      title: 'welcome.md',
      content: [
        '# Welcome to Markdown Note IDE',
        '',
        'A multi-document workbench built with **RedDokia** and on-demand \`marked\` (loaded via ESM CDN).',
        '',
        '## Key Features',
        '- Open external \`.md\` files or create new tabs via **File → Open Note / New Note** (\`openView\`)',
        '- Rename any tab inline by editing the filename input and pressing \`Enter\` (\`updateView\`)',
        '- Each document tracks its own \`dirty (●)\` state independently',
        '',
        '## Try It Live',
        '> Edit this text, switch to \`architecture.md\`, or open \`checklist.md\` from **File → Open Sample**!',
        '',
        '\`\`\`ts',
        "controller.openView('note-checklist', {",
        "  templateId: 'markdown-editor',",
        "  title: 'checklist.md',",
        '});',
        '\`\`\`',
      ].join('\\n'),
    },
    {
      id: 'note-architecture',
      title: 'architecture.md',
      content: [
        '# Multi-Panel Architecture',
        '',
        'This showcase demonstrates the **Single Source of Truth** pattern for multi-tab IDEs.',
        '',
        '## Panel Roles',
        '- **TopBar (File / View)**: Creates/opens \`.md\` tabs, saves \`.md\` files, and switches themes',
        '- **Markdown Editor**: Dynamic template view bound to a single \`noteId\`',
        '- **Live Preview**: Subscribes to \`activeNoteId\` and renders safe HTML via on-demand \`marked\`',
        '',
        '## File Save & Open',
        'Use **File → Save Note (.md)** to download the active note, or **File → Open Note (.md)...** to load a local Markdown file.',
      ].join('\\n'),
    },
    {
      id: 'note-checklist',
      title: 'checklist.md',
      content: [
        '# Editor Verification Checklist',
        '',
        '## Multi-Tab Workflow',
        '- [x] Open \`checklist.md\` dynamically from **File → Open Sample**',
        '- [ ] Edit two notes and verify independent \`●\` dirty indicators',
        '- [ ] Rename a tab inline and check the tab bar & preview header',
        '- [ ] Tear off **Live Preview** with \`Alt + Drag\` while typing',
        '',
        '## File Open & Save',
        '- [ ] Save the active note as a \`.md\` file',
        '- [ ] Open a local \`.md\` file as a new dynamic tab',
      ].join('\\n'),
    },
  ];

  return seeds.map((seed) => ({
    ...seed,
    savedContent: seed.content,
  }));
}

type Listener = () => void;
const listeners = new Set<Listener>();

let notesList: MarkdownNote[] = createInitialNotes();
let activeNoteId: string = notesList[0].id;
let nextNoteSeq = 1;

function notify(): void {
  listeners.forEach((listener) => listener());
}

export function getNoteById(noteId: string): MarkdownNote | undefined {
  return notesList.find((note) => note.id === noteId);
}

export function isNoteDirty(noteId: string): boolean {
  const note = getNoteById(noteId);
  return Boolean(note && note.content !== note.savedContent);
}

export function setActiveNote(noteId: string): void {
  if (activeNoteId === noteId || !getNoteById(noteId)) return;
  activeNoteId = noteId;
  notify();
}

export function updateNoteContent(noteId: string, content: string): void {
  const note = getNoteById(noteId);
  if (!note || note.content === content) return;
  note.content = content;
  notify();
}

function downloadNoteFallback(title: string, content: string): void {
  const blob = new Blob([content], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = title;
  link.click();
  URL.revokeObjectURL(url);
}

export async function saveNoteAsMd(noteId: string): Promise<boolean> {
  const note = getNoteById(noteId);
  if (!note) return false;

  try {
    if (note.fileHandle) {
      const writable = await note.fileHandle.createWritable();
      await writable.write(note.content);
      await writable.close();
    } else {
      const pickerWin = window as FilePickerWindow;
      if (typeof pickerWin.showSaveFilePicker === 'function') {
        const handle = await pickerWin.showSaveFilePicker({
          suggestedName: note.title,
          types: [
            {
              description: 'Markdown Files',
              accept: { 'text/markdown': ['.md', '.markdown', '.txt'] },
            },
          ],
        });
        const writable = await handle.createWritable();
        await writable.write(note.content);
        await writable.close();
        note.fileHandle = handle;
        note.title = handle.name.endsWith('.md') ? handle.name : \`\${handle.name}.md\`;
      } else {
        downloadNoteFallback(note.title, note.content);
      }
    }
    note.savedContent = note.content;
    notify();
    return true;
  } catch (err) {
    // User cancelled the native save dialog
    if (err instanceof DOMException && err.name === 'AbortError') {
      return false;
    }
    downloadNoteFallback(note.title, note.content);
    note.savedContent = note.content;
    notify();
    return true;
  }
}

export function saveActiveNoteAsMd(): Promise<boolean> {
  return saveNoteAsMd(activeNoteId);
}

export function createNote(title?: string, content?: string): MarkdownNote {
  const seq = nextNoteSeq++;
  const finalTitle = title?.trim() || \`untitled-\${seq}.md\`;
  const finalContent =
    content ??
    \`# \${finalTitle.replace(/\\.md$/i, '')}\\n\\nStart writing your Markdown note here.\\n\\n## Notes\\n- Item 1\\n\`;
  const note: MarkdownNote = {
    id: \`note-custom-\${Date.now()}-\${seq}\`,
    title: finalTitle.endsWith('.md') ? finalTitle : \`\${finalTitle}.md\`,
    content: finalContent,
    savedContent: finalContent,
  };
  notesList = [...notesList, note];
  activeNoteId = note.id;
  notify();
  return note;
}

function upsertImportedNote(
  fileName: string,
  content: string,
  fileHandle?: FileHandleLike
): MarkdownNote {
  const normalizedTitle = fileName.endsWith('.md') ? fileName : \`\${fileName}.md\`;
  const existing = notesList.find(
    (n) => n.title.toLowerCase() === normalizedTitle.toLowerCase()
  );
  if (existing) {
    existing.content = content;
    existing.savedContent = content;
    if (fileHandle) existing.fileHandle = fileHandle;
    activeNoteId = existing.id;
    notify();
    return existing;
  }
  const created = createNote(normalizedTitle, content);
  if (fileHandle) created.fileHandle = fileHandle;
  return created;
}

export function openImportMdDialog(onImported?: (note: MarkdownNote) => void): void {
  const pickerWin = window as FilePickerWindow;
  if (typeof pickerWin.showOpenFilePicker === 'function') {
    void pickerWin
      .showOpenFilePicker({
        multiple: false,
        types: [
          {
            description: 'Markdown Files',
            accept: { 'text/markdown': ['.md', '.markdown', '.txt'] },
          },
        ],
      })
      .then(async ([handle]) => {
        if (!handle) return;
        const file = await handle.getFile();
        const content = await file.text();
        const note = upsertImportedNote(file.name, content, handle);
        onImported?.(note);
      })
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
      });
    return;
  }

  const input = document.createElement('input');
  input.type = 'file';
  input.accept = '.md,.markdown,.txt,text/markdown,text/plain';
  input.onchange = () => {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const note = upsertImportedNote(file.name, String(reader.result ?? ''));
      onImported?.(note);
    };
    reader.readAsText(file);
  };
  input.click();
}

export function subscribeNotes(listener: Listener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
`;export{e as default};
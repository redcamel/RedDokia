import {
  AlertTriangle,
  Bot,
  FileCode2,
  FileText,
  FolderTree,
  Terminal
} from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia/react';
import {
  AiCopilotChatPanel,
  FileTreeExplorerPanel,
  IdeCodeEditorPanel,
  IdeProblemsPanel,
  IdeTerminalPanel
} from './panels';

export const aiIdeViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'file-tree',
    title: 'Explorer',
    icon: FolderTree,
    closable: false,
    component: FileTreeExplorerPanel
  },
  {
    id: 'ide-code-template',
    title: 'Code Editor',
    icon: FileCode2,
    renamable: true,
    component: IdeCodeEditorPanel
  },
  {
    id: 'file-index-ts',
    title: 'RedDokiaEngine.ts',
    icon: FileCode2,
    badge: 'M',
    pinned: true,
    renamable: true,
    component: IdeCodeEditorPanel
  },
  {
    id: 'file-readme-md',
    title: 'ARCHITECTURE.md',
    icon: FileText,
    badge: 'M',
    preview: true,
    renamable: true,
    component: IdeCodeEditorPanel
  },
  {
    id: 'ai-copilot-chat',
    title: 'AI Copilot (Slide-Over Drawer)',
    icon: Bot,
    badge: 'AI',
    component: AiCopilotChatPanel
  },
  {
    id: 'ide-terminal',
    title: 'Terminal',
    icon: Terminal,
    component: IdeTerminalPanel
  },
  {
    id: 'ide-problems',
    title: 'Problems',
    icon: AlertTriangle,
    badge: 0,
    component: IdeProblemsPanel
  }
];

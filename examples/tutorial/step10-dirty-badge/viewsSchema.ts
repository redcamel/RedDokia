import { AlertTriangle, FileCode2, Sparkles } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import {
  BadgeDiagnosticsPanel,
  DirtyBadgeGuidePanel,
  DirtyEditorDocPanel
} from './panels';

export const step10ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'dirty-badge-guide',
    title: 'Dirty & Badge Control',
    icon: Sparkles,
    closable: false,
    component: DirtyBadgeGuidePanel
  },
  {
    id: 'dirty-editor-doc',
    title: 'Shader_Draft.wgsl',
    icon: FileCode2,
    dirty: true,
    badge: 'DRAFT',
    component: DirtyEditorDocPanel
  },
  {
    id: 'badge-diagnostics-panel',
    title: 'Diagnostics',
    icon: AlertTriangle,
    badge: '3 ERR',
    component: BadgeDiagnosticsPanel
  }
];

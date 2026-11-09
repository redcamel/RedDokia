import { FileCheck2, FileCode2, Layers } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { MruBulkGuidePanel, MruSampleDocPanel } from './panels';

export const step12ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'mru-bulk-guide',
    title: 'MRU & Bulk Close Guide',
    icon: Layers,
    pinned: true,
    closable: false,
    component: MruBulkGuidePanel
  },
  {
    id: 'mru-saved-doc-1',
    title: 'Saved_Doc_1.ts',
    icon: FileCheck2,
    component: MruSampleDocPanel
  },
  {
    id: 'mru-dirty-doc-2',
    title: 'Unsaved_Doc_2.ts',
    icon: FileCode2,
    dirty: true,
    badge: 'DIRTY',
    component: MruSampleDocPanel
  },
  {
    id: 'mru-saved-doc-3',
    title: 'Saved_Doc_3.ts',
    icon: FileCheck2,
    component: MruSampleDocPanel
  },
  {
    id: 'mru-saved-doc-4',
    title: 'Saved_Doc_4.ts',
    icon: FileCheck2,
    component: MruSampleDocPanel
  }
];

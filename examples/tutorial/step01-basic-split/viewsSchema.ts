import { Columns, SplitSquareHorizontal } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { BasicSplitGuidePanel, BasicSplitPreviewPanel } from './panels';

export const step01ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'basic-split-guide',
    title: 'Left Panel · Basic Split Guide',
    icon: Columns,
    closable: false,
    component: BasicSplitGuidePanel
  },
  {
    id: 'basic-split-preview',
    title: 'Right Panel · Live Area',
    icon: SplitSquareHorizontal,
    closable: false,
    component: BasicSplitPreviewPanel
  }
];

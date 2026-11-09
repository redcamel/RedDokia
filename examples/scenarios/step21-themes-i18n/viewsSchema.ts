import { Layers, Palette } from 'lucide-react';
import type { RedDokiaViewSchema } from 'reddokia';
import { CssThemeGuidePanel, CssThemePreviewSidePanel } from './panels';

export const step21ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'css-theme-guide',
    title: 'Themes & i18n Lab',
    icon: Palette,
    closable: false,
    component: CssThemeGuidePanel
  },
  {
    id: 'css-theme-preview-side',
    title: 'Theme & Locale Inspector',
    icon: Layers,
    component: CssThemePreviewSidePanel
  }
];

import type { RedDokiaTheme, RedDokiaViewSpec } from 'reddokia';
import { REDDOKIA_THEMES } from 'reddokia';
import { ShellAndThemeGuideView } from './views/ShellAndThemeGuideView';
import { ThemePreviewCardView } from './views/ThemePreviewCardView';

export const STEP8_CUSTOM_THEMES: Record<string, RedDokiaTheme> = {
  ...REDDOKIA_THEMES,
  'cyber-crimson': {
    id: 'cyber-crimson',
    label: 'Cyber Crimson (커스텀 테마)',
    shellBg: '#0E090C',
    toolbarBg: '#170E14',
    stripeBg: '#140C11',
    groupHeaderBg: '#22131C',
    editorBg: '#160D13',
    panelBg: '#1C1018',
    border: '#3D1E30',
    accent: '#F43F5E',
    accentTeal: '#FB923C',
    textMain: '#FCE7F3',
    textMuted: '#BC8CA5',
    tabActiveBg: '#2E1724',
    tabInactiveBg: '#1B0E16',
    islandGap: 8,
    islandRadius: '12px'
  }
};

export const STEP8_VIEWS: RedDokiaViewSpec[] = [
  {
    id: 'shell-theme-guide',
    title: '1. TopBar / StatusBar 슬롯 & 테마 가이드',
    icon: 'Palette',
    badge: 'STEP 8',
    closable: false,
    component: ShellAndThemeGuideView
  },
  {
    id: 'theme-preview-card',
    title: '2. Islands 간격 & 곡률 미리보기',
    icon: 'Sparkles',
    closable: false,
    component: ThemePreviewCardView
  }
];

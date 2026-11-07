import type { RedDokiaTheme } from '../types';

export const DEFAULT_THEME_ID = 'ws-islands';

export const REDDOKIA_THEMES: Record<string, RedDokiaTheme> = {
  'ws-darcula': {
    id: 'ws-darcula',
    label: 'WS Darcula',
    shellBg: '#3C3F41',
    toolbarBg: '#3C3F41',
    stripeBg: '#3C3F41',
    groupHeaderBg: '#3C3F41',
    editorBg: '#2B2B2B',
    panelBg: '#313335',
    border: '#515151',
    accent: '#4A88C7',
    accentTeal: '#00CDD7',
    textMain: '#A9B7C6',
    textMuted: '#787878',
    tabActiveBg: '#2B2B2B',
    tabInactiveBg: '#3C3F41',
    islandGap: 0,
    islandRadius: '0px'
  },
  'ws-islands': {
    id: 'ws-islands',
    label: 'WS Islands (New UI)',
    shellBg: '#121316',
    toolbarBg: '#1E1F22',
    stripeBg: '#1E1F22',
    groupHeaderBg: '#2B2D30',
    editorBg: '#1E1F22',
    panelBg: '#25262A',
    border: '#393B40',
    accent: '#3574F0',
    accentTeal: '#00CDD7',
    textMain: '#DFE1E5',
    textMuted: '#868A91',
    tabActiveBg: '#1E1F22',
    tabInactiveBg: '#2B2D30',
    islandGap: 5,
    islandRadius: '10px'
  },
  'ws-light': {
    id: 'ws-light',
    label: 'WS Light',
    shellBg: '#EBECF0',
    toolbarBg: '#F7F8FA',
    stripeBg: '#F7F8FA',
    groupHeaderBg: '#EBECF0',
    editorBg: '#FFFFFF',
    panelBg: '#F7F8FA',
    border: '#D3D5DB',
    accent: '#3574F0',
    accentTeal: '#00959E',
    textMain: '#1E1F22',
    textMuted: '#6C707E',
    tabActiveBg: '#FFFFFF',
    tabInactiveBg: '#EBECF0',
    islandGap: 4,
    islandRadius: '8px'
  }
};

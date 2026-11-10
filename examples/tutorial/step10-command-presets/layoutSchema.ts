import type { RedDokiaLayoutPreset, RedDokiaLayoutSchema } from 'reddokia';

export const step10LayoutSchema: RedDokiaLayoutSchema = {
  id: 'p10-coding-root',
  type: 'row',
  children: [
    {
      id: 'p10-main-col',
      type: 'col',
      centerStage: true,
      weight: 72,
      children: [
        { id: 'p10-editor-group', centerStage: true, views: ['preset-editor'], weight: 68 },
        { id: 'p10-console-group', edgeSlot: 'bottom', views: ['preset-console'], weight: 32 },
      ],
    },
    {
      id: 'p10-debug-side',
      edgeSlot: 'right-top',
      views: ['preset-debugger'],
      weight: 28,
    },
  ],
};

export const step10DebugPresetLayout: RedDokiaLayoutSchema = {
  id: 'p10-debug-root',
  type: 'row',
  children: [
    { id: 'p10-dbg-left', edgeSlot: 'left-top', views: ['preset-debugger'], weight: 38 },
    {
      id: 'p10-dbg-right',
      type: 'col',
      centerStage: true,
      weight: 62,
      children: [
        { id: 'p10-dbg-editor', centerStage: true, views: ['preset-editor'], weight: 50 },
        { id: 'p10-dbg-console', edgeSlot: 'bottom', views: ['preset-console'], weight: 50 },
      ],
    },
  ],
};

export const step10FocusPresetLayout: RedDokiaLayoutSchema = {
  id: 'p10-focus-root',
  type: 'row',
  children: [
    { id: 'p10-focus-center', centerStage: true, views: ['preset-editor'], weight: 100 },
    { id: 'p10-focus-console', edgeSlot: 'bottom', views: ['preset-console'], size: 180, collapsed: true },
    { id: 'p10-focus-debug', edgeSlot: 'right-top', views: ['preset-debugger'], size: 240, collapsed: true },
  ],
};

export const step10Presets: RedDokiaLayoutPreset[] = [
  {
    id: 'preset-coding',
    label: 'Coding Workspace',
    description: 'Balanced editor, bottom console, and right debugger.',
    layout: step10LayoutSchema,
  },
  {
    id: 'preset-debug',
    label: 'Debug Triage (50/50 Stack)',
    description: 'Wide left debugger with equal editor/console split.',
    layout: step10DebugPresetLayout,
  },
  {
    id: 'preset-focus',
    label: 'Deep Focus Mode',
    description: 'Collapses peripheral tools for distraction-free editing.',
    layout: step10FocusPresetLayout,
  },
];

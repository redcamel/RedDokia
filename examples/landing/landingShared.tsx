import React, { type ReactNode } from 'react';

const LANDING_TOKEN_REGEX =
  /(\/\/[^\n]*|<!--[\s\S]*?-->|'[^']*'|"[^"]*"|`[^`]*`|\b(?:import|from|export|const|let|function|return|new|type|default)\b|<\/?[A-Za-z][A-Za-z0-9-]*|\/?>|\b\d+\b)/g;

export function highlightLandingCode(code: string): ReactNode[] {
  const parts: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let key = 0;
  LANDING_TOKEN_REGEX.lastIndex = 0;
  while ((match = LANDING_TOKEN_REGEX.exec(code)) !== null) {
    if (match.index > lastIndex) {
      parts.push(code.slice(lastIndex, match.index));
    }
    const tok = match[0];
    let cls = 'ld-tok-kw';
    if (tok.startsWith('//') || tok.startsWith('<!--')) {
      cls = 'ld-tok-cm';
    } else if (tok.startsWith("'") || tok.startsWith('"') || tok.startsWith('`')) {
      cls = 'ld-tok-str';
    } else if (tok.startsWith('<') || tok === '>' || tok === '/>') {
      cls = 'ld-tok-tag';
    } else if (/^\d+$/.test(tok)) {
      cls = 'ld-tok-num';
    }
    parts.push(
      <span key={key++} className={cls}>
        {tok}
      </span>
    );
    lastIndex = match.index + tok.length;
  }
  if (lastIndex < code.length) {
    parts.push(code.slice(lastIndex));
  }
  return parts;
}

export type LandingLang = 'ko' | 'en';
export type TargetFramework = 'react' | 'vue' | 'svelte' | 'vanilla';
export type QuickStartTabId = 'index' | 'layoutSchema.ts' | 'viewsSchema.ts' | 'panels';

const PG_LANG_STORAGE_KEY = 'reddokia-pg-lang';

export function getInitialLang(): LandingLang {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(PG_LANG_STORAGE_KEY);
    if (saved === 'ko' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  const navLang = (
    window.navigator.languages?.[0] ??
    window.navigator.language ??
    ''
  ).toLowerCase();
  return navLang.startsWith('ko') ? 'ko' : 'en';
}

export function saveLandingLang(next: LandingLang): void {
  try {
    window.localStorage.setItem(PG_LANG_STORAGE_KEY, next);
  } catch {
    // ignore storage errors
  }
}

export const ReactBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="-11.5 -10.23174 23 20.46348"
    fill="none"
    aria-hidden="true"
  >
    <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
    <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
      <ellipse rx="11" ry="4.2" />
      <ellipse rx="11" ry="4.2" transform="rotate(60)" />
      <ellipse rx="11" ry="4.2" transform="rotate(120)" />
    </g>
  </svg>
);

export const VueBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path d="M2 3h4l6 10.4L18 3h4L12 20.4 2 3z" fill="#41B883" />
    <path d="M6 3h3.6L12 7.2 14.4 3H18l-6 10.4L6 3z" fill="#35495E" />
  </svg>
);

export const SvelteBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <path
      d="M19.6 5.2C18 2.8 14.7 2.1 12.2 3.7L6.7 7.2C4.8 8.4 3.9 10.6 4.4 12.8c.2.8.6 1.5 1.1 2.1-.4.7-.6 1.5-.6 2.3 0 .8.2 1.6.7 2.4 1.6 2.4 4.9 3.1 7.4 1.5l5.5-3.5c1.9-1.2 2.8-3.4 2.3-5.6-.2-.8-.6-1.5-1.1-2.1.4-.7.6-1.5.6-2.3 0-.8-.2-1.6-.7-2.4z"
      fill="#FF3E00"
    />
    <path
      d="M10.8 18.2c-1.4.4-2.9-.2-3.6-1.4-.2-.4-.4-.9-.4-1.4 0-.3.1-.7.2-1l.2-.4.4.3c.8.6 1.8.9 2.8 1l.3.1-.1.3c-.1.4 0 .8.2 1.1.4.6 1.2.8 1.8.4l4.7-3c.4-.2.6-.6.6-1.1 0-.2-.1-.5-.2-.7-.4-.6-1.1-.8-1.8-.5l-1.8 1.1c-1.4.9-3.3.5-4.3-.9-.4-.6-.6-1.3-.6-2.1 0-1.3.7-2.5 1.8-3.2l4.7-3c1.4-.4 2.9.2 3.6 1.4.2.4.4.9.4 1.4 0 .3-.1.7-.2 1l-.2.4-.4-.3c-.8-.6-1.8-.9-2.8-1l-.3-.1.1-.3c.1-.4 0-.8-.2-1.1-.4-.6-1.2-.8-1.8-.4l-4.7 3c-.4.2-.6.6-.6 1.1 0 .2.1.5.2.7.4.6 1.1.8 1.8.5l1.8-1.1c1.4-.9 3.3-.5 4.3.9.4.6.6 1.3.6 2.1 0 1.3-.7 2.5-1.8 3.2l-4.7 3z"
      fill="#FFFFFF"
    />
  </svg>
);

export const VanillaBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
    <path
      d="M12.6 17.2c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-.9l1.1-.7c.2.4.5.6.9.6.5 0 .8-.2.8-.9v-4.9h1.3v4.7zm4.7 2.1c-1.3 0-2.1-.6-2.5-1.5l1.1-.6c.3.5.7.9 1.4.9.6 0 1-.3 1-.7 0-.5-.4-.7-1.1-1l-.4-.2c-1.1-.5-1.8-1.1-1.8-2.3 0-1.1.9-2 2.2-2 1 0 1.7.3 2.2 1.2l-1.1.7c-.2-.4-.6-.7-1.1-.7-.5 0-.8.3-.8.7 0 .5.3.7 1 .9l.4.2c1.3.6 2 1.1 2 2.4 0 1.3-1 2-2.5 2z"
      fill="#111318"
    />
  </svg>
);

export const GitHubBrandIcon: React.FC<{ size?: number }> = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.649.5.5 5.649.5 12c0 5.084 3.297 9.395 7.868 10.916.575.107.786-.25.786-.554 0-.274-.01-1.182-.016-2.144-3.2.695-3.876-1.36-3.876-1.36-.523-1.329-1.278-1.682-1.278-1.682-1.044-.714.079-.7.079-.7 1.155.082 1.763 1.186 1.763 1.186 1.026 1.759 2.692 1.251 3.349.956.104-.743.401-1.251.73-1.538-2.555-.291-5.242-1.278-5.242-5.686 0-1.256.449-2.283 1.185-3.088-.119-.29-.513-1.461.112-3.046 0 0 .966-.309 3.166 1.18a10.99 10.99 0 0 1 2.884-.388c.978.005 1.964.132 2.884.388 2.198-1.489 3.163-1.18 3.163-1.18.627 1.585.233 2.756.114 3.046.738.805 1.184 1.832 1.184 3.088 0 4.419-2.691 5.392-5.254 5.677.413.356.781 1.057.781 2.131 0 1.539-.014 2.778-.014 3.157 0 .307.207.666.792.553C20.207 21.391 23.5 17.081 23.5 12 23.5 5.649 18.351.5 12 .5z" />
  </svg>
);

export const XBrandIcon: React.FC<{ size?: number }> = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

export const SHARED_LAYOUT_SCHEMA_CODE = `// layoutSchema.ts — 100% identical across React, Vue, Svelte & Vanilla
import type { RedDokiaLayoutSchema } from 'reddokia';

export const layoutSchema: RedDokiaLayoutSchema = {
  leftTopEdgeBar: { size: 250, children: ['hierarchy'] },
  contents: ['viewport', 'shader'],
  rightTopEdgeBar: { size: 280, children: ['inspector'] }
};`;

export const SHARED_VIEWS_SCHEMA_CODE = `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel';
import InspectorPanel from './InspectorPanel';
import ShaderPanel from './ShaderPanel';
import ViewportPanel from './ViewportPanel';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: RedDokiaIcons.Layers, component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: RedDokiaIcons.Layout, component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: RedDokiaIcons.Terminal, component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: RedDokiaIcons.Columns, component: InspectorPanel }
];`;

export const QUICKSTART_FILES: Record<TargetFramework, Record<QuickStartTabId, string>> = {
  react: {
    index: `// App.tsx (React) — Scoped .rd-* styles auto-inject on import
import { RedDokia } from 'reddokia/react';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

export function StudioApp() {
  return (
    <RedDokia
      storageKey="studio-layout-v1"
      views={viewsSchema}
      layout={layoutSchema}
    />
  );
}`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': SHARED_VIEWS_SCHEMA_CODE,
    panels: `// ViewportPanel.tsx (React Component)
import type { RedDokiaViewRenderProps } from 'reddokia';

export default function ViewportPanel({ width, height }: RedDokiaViewRenderProps) {
  return <div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>;
}`
  },
  vue: {
    index: `<!-- App.vue (Vue 3) — Zero-Unmount <Teleport> view hosting -->
<script setup lang="ts">
import { RedDokia } from 'reddokia/vue';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';
</script>

<template>
  <RedDokia
    storageKey="studio-layout-v1"
    :views="viewsSchema"
    :layout="layoutSchema"
  />
</template>`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel.vue';
import InspectorPanel from './InspectorPanel.vue';
import ShaderPanel from './ShaderPanel.vue';
import ViewportPanel from './ViewportPanel.vue';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: RedDokiaIcons.Layers, component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: RedDokiaIcons.Layout, component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: RedDokiaIcons.Terminal, component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: RedDokiaIcons.Columns, component: InspectorPanel }
];`,
    panels: `<!-- ViewportPanel.vue (Vue 3 SFC) -->
<script setup lang="ts">
import type { RedDokiaViewRenderProps } from 'reddokia';

defineProps<RedDokiaViewRenderProps>();
</script>

<template>
  <div>Viewport ({{ Math.round(width) }} × {{ Math.round(height) }} px)</div>
</template>`
  },
  svelte: {
    index: `<!-- App.svelte (Svelte 5) — Component or use:redDokia Action -->
<script lang="ts">
  import { RedDokia } from 'reddokia/svelte';
  import { layoutSchema } from './layoutSchema';
  import { viewsSchema } from './viewsSchema';
</script>

<RedDokia
  storageKey="studio-layout-v1"
  views={viewsSchema}
  layout={layoutSchema}
/>`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': `// viewsSchema.ts — 100% identical structure across React, Vue, Svelte & Vanilla
import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import HierarchyPanel from './HierarchyPanel.svelte';
import InspectorPanel from './InspectorPanel.svelte';
import ShaderPanel from './ShaderPanel.svelte';
import ViewportPanel from './ViewportPanel.svelte';

export const viewsSchema: RedDokiaViewSchema[] = [
  { id: 'hierarchy', title: 'Hierarchy', icon: RedDokiaIcons.Layers, component: HierarchyPanel },
  { id: 'viewport', title: '3D Viewport', icon: RedDokiaIcons.Layout, component: ViewportPanel },
  { id: 'shader', title: 'Surface.wgsl', icon: RedDokiaIcons.Terminal, component: ShaderPanel },
  { id: 'inspector', title: 'Inspector', icon: RedDokiaIcons.Columns, component: InspectorPanel }
];`,
    panels: `<!-- ViewportPanel.svelte (Svelte 5 Runes SFC) -->
<script lang="ts">
  import type { RedDokiaViewRenderProps } from 'reddokia';

  let { width, height }: RedDokiaViewRenderProps = $props();
</script>

<div>Viewport ({Math.round(width)} × {Math.round(height)} px)</div>`
  },
  vanilla: {
    index: `// index.ts (Vanilla TS/JS) — Zero external dependencies
import { RedDokia } from 'reddokia';
import { layoutSchema } from './layoutSchema';
import { viewsSchema } from './viewsSchema';

const container = document.getElementById('app')!;

const instance = new RedDokia(container, {
  storageKey: 'studio-layout-v1',
  views: viewsSchema,
  layout: layoutSchema
});`,
    'layoutSchema.ts': SHARED_LAYOUT_SCHEMA_CODE,
    'viewsSchema.ts': SHARED_VIEWS_SCHEMA_CODE,
    panels: `// ViewportPanel.ts (Pure DOM Mount Function)
import type { RedDokiaViewMountHandler } from 'reddokia';

export const ViewportPanel: RedDokiaViewMountHandler = (el, { width, height }) => {
  el.textContent = \`Viewport (\${Math.round(width)} × \${Math.round(height)} px)\`;
  return {
    update: ({ width: w, height: h }) => {
      el.textContent = \`Viewport (\${Math.round(w)} × \${Math.round(h)} px)\`;
    }
  };
};`
  }
};

export const QUICKSTART_TAB_IDS: QuickStartTabId[] = [
  'index',
  'layoutSchema.ts',
  'viewsSchema.ts',
  'panels'
];

export function getTabLabel(tabId: QuickStartTabId, fw: TargetFramework): string {
  if (tabId === 'index') {
    if (fw === 'react') return 'App.tsx';
    if (fw === 'vue') return 'App.vue';
    if (fw === 'svelte') return 'App.svelte';
    return 'index.ts';
  }
  if (tabId === 'panels') {
    if (fw === 'react') return 'ViewportPanel.tsx';
    if (fw === 'vue') return 'ViewportPanel.vue';
    if (fw === 'svelte') return 'ViewportPanel.svelte';
    return 'ViewportPanel.ts';
  }
  return tabId;
}

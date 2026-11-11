import type { RedDokiaViewSchema } from 'reddokia';
import ChromeEditorPanel from './ChromeEditorPanel.svelte';
import ChromeNavPanel from './ChromeNavPanel.svelte';

/**
 * [EN] View registry mapping the Workspace sidebar and AppShell editor view to Svelte 5 components (`.svelte`).
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 Svelte 5 컴포넌트(`.svelte`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'chrome-nav',
    title: 'Workspace',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: ChromeNavPanel,
  },
  {
    id: 'chrome-editor',
    title: 'AppShell.tsx',
    icon: 'AppWindow',
    defaultRole: 'document',
    component: ChromeEditorPanel,
  },
];

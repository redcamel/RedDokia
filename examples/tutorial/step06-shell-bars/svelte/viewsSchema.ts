import type { RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel.svelte';
import WorkspacePanel from './WorkspacePanel.svelte';

/**
 * [EN] View registry mapping the Workspace sidebar and ShellApp editor view to Svelte 5 components.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 Svelte 5 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step06ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    icon: 'Layers',
    component: WorkspacePanel,
  },
  {
    id: 'editor',
    title: 'ShellApp.tsx',
    icon: 'Code2',
    component: EditorPanel,
  },
];

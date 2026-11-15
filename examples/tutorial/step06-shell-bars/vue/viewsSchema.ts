import type { RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel.vue';
import WorkspacePanel from './WorkspacePanel.vue';

/**
 * [EN] View registry mapping the Workspace sidebar and ShellApp editor view to Vue 3 components.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 Vue 3 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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

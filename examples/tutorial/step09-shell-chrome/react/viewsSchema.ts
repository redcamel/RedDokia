import type { RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel';
import WorkspacePanel from './WorkspacePanel';

/**
 * [EN] View registry mapping the Workspace sidebar and AppShell editor view to React components.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 React 컴포넌트와 매핑하는 뷰 레지스트리입니다.
 */
export const step09ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    icon: 'FolderTree',
    defaultRole: 'tool',
    component: WorkspacePanel,
  },
  {
    id: 'editor',
    title: 'AppShell.tsx',
    icon: 'AppWindow',
    defaultRole: 'document',
    component: EditorPanel,
  },
];

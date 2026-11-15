import type { RedDokiaViewSchema } from 'reddokia';
import ChromeEditorPanel from './ChromeEditorPanel';
import ChromeNavPanel from './ChromeNavPanel';

/**
 * [EN] View registry mapping the Workspace sidebar and AppShell editor view to React components.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 React 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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

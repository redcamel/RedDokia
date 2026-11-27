var e=`import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import EditorPanel from './EditorPanel';
import WorkspacePanel from './WorkspacePanel';

/**
 * [EN] View registry mapping the Workspace sidebar and Editor view to pure DOM mount handlers.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 순수 DOM 마운트 핸들러와 매핑하는 뷰 레지스트리입니다.
 */
export const viewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'workspace',
    title: 'Workspace',
    icon: RedDokiaIcons.Layers,
    component: WorkspacePanel,
  },
  {
    id: 'editor',
    title: 'Editor',
    icon: RedDokiaIcons.Code2,
    component: EditorPanel,
  },
];
`;export{e as default};
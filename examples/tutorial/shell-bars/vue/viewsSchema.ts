import { RedDokiaIcons, type RedDokiaViewSchema } from 'reddokia';
import code2Icon from '../../../common/icons/code-2.svg?raw';
import EditorPanel from './EditorPanel.vue';
import WorkspacePanel from './WorkspacePanel.vue';

/**
 * [EN] View registry mapping the Workspace sidebar and Editor view to Vue 3 components.
 * [KO] 좌측 워크스페이스 사이드바와 메인 에디터 뷰를 Vue 3 컴포넌트와 매핑하는 뷰 레지스트리입니다.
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
    icon: code2Icon,
    component: EditorPanel,
  },
];

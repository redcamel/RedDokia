import type { RedDokiaViewSchema } from 'reddokia';
import CenterDocPanel from './CenterDocPanel.vue';
import EphemeralToolPanel from './EphemeralToolPanel.vue';

/**
 * [EN] View registry mapping 2 ephemeral tool views and 2 protected CenterStage document views to Vue 3 SFCs (`.vue`).
 * [KO] 2개의 일반 도구 뷰와 2개의 CenterStage 문서 뷰를 Vue 3 단일 파일 컴포넌트(`.vue`)와 매핑하는 뷰 레지스트리입니다.
 */
export const step05ViewsSchema: RedDokiaViewSchema[] = [
  {
    id: 'cs-tool-a',
    title: 'Scratchpad A',
    icon: 'Wrench',
    defaultRole: 'tool',
    component: EphemeralToolPanel,
  },
  {
    id: 'cs-tool-b',
    title: 'Scratchpad B',
    icon: 'Puzzle',
    defaultRole: 'tool',
    component: EphemeralToolPanel,
  },
  {
    id: 'cs-doc-1',
    title: 'SceneGraph.tsx',
    icon: 'FileCode',
    defaultRole: 'document',
    component: CenterDocPanel,
  },
  {
    id: 'cs-doc-2',
    title: 'ShaderPass.wgsl',
    icon: 'Code2',
    defaultRole: 'document',
    component: CenterDocPanel,
  },
];

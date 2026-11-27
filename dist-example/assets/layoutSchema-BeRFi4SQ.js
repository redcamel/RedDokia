var e=`import type { RedDokiaLayoutSchema } from 'reddokia';

/**
 * [EN] Two-column workspace demonstrating custom group header action buttons (\`renderGroupActions\`) on every docked group.
 * [KO] 모든 도킹 그룹 헤더 우측에 커스텀 액션 버튼(\`renderGroupActions\`)을 주입하는 워크스페이스 레이아웃입니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: ['editor-main', 'preview-stage'],
  rightTopEdgeBar: {
    children: ['inspector-panel'],
    size: 300,
  },
};
`;export{e as default};
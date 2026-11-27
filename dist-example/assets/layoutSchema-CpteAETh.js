var e=`import type { RedDokiaLayoutSchema } from 'reddokia';
import EmptyContents from './EmptyContents';

/**
 * [EN] Renders \`renderEmptyContents\` automatically when all tabs inside \`contents\` are closed.
 * [KO] \`contents\` 내부의 탭을 모두 닫았을 때 커스텀 빈 화면(\`renderEmptyContents\`)을 표시합니다.
 */
export const layoutSchema: RedDokiaLayoutSchema = {
  contents: {
    children: ['main-doc', 'readme-doc'],
    renderEmptyContents: EmptyContents,
  },
};
`;export{e as default};